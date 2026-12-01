<?php
/**
 * ITHAYA FINTECH - CONTACT INQUIRY API HANDLER
 * Designed for Namecheap cPanel PHP environments.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

// Configuration
$recipient_email = 'admin@ithayafintech.com'; // Destination email address
$site_name = 'ITHAYA Fintech';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed. Use POST.']);
    exit;
}

// Read raw JSON input or form post
$raw_input = file_get_contents('php://input');
$data = json_decode($raw_input, true);

if (!$data) {
    $data = $_POST;
}

$name = isset($data['name']) ? trim(strip_tags($data['name'])) : '';
$company = isset($data['company']) ? trim(strip_tags($data['company'])) : 'Not specified';
$email = isset($data['email']) ? trim(filter_var($data['email'], FILTER_SANITIZE_EMAIL)) : '';
$interest = isset($data['interest']) ? trim(strip_tags($data['interest'])) : 'General';
$message = isset($data['message']) ? trim(strip_tags($data['message'])) : '';

// Validation
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields (Name, Email, Message).']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address provided.']);
    exit;
}

// Log inquiry safely to file (backup storage on server)
$log_entry = [
    'timestamp' => date('Y-m-d H:i:s T'),
    'name' => $name,
    'company' => $company,
    'email' => $email,
    'interest' => $interest,
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'UNKNOWN'
];

$log_file = __DIR__ . '/inquiries_log.json';
$existing_logs = [];
if (file_exists($log_file)) {
    $existing_logs = json_decode(file_get_contents($log_file), true) ?: [];
}
$existing_logs[] = $log_entry;
@file_put_contents($log_file, json_encode($existing_logs, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

// Attempt to dispatch email via standard PHP mail
$email_subject = "[$site_name Inquiry] New message from " . $name . " - " . $interest;
$email_body = "You have received a new inquiry on ithayafintech.com:\n\n" .
              "Name: " . $name . "\n" .
              "Company: " . $company . "\n" .
              "Work Email: " . $email . "\n" .
              "Topic / Interest: " . $interest . "\n" .
              "Date: " . date('Y-m-d H:i:s') . "\n\n" .
              "Message:\n" . $message . "\n\n" .
              "----------------------------------------\n" .
              "Sender IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'N/A') . "\n";

$headers = "From: noreply@ithayafintech.com\r\n" .
           "Reply-To: " . $email . "\r\n" .
           "X-Mailer: PHP/" . phpversion();

$mail_sent = @mail($recipient_email, $email_subject, $email_body, $headers);

echo json_encode([
    'success' => true,
    'message' => 'Your inquiry has been successfully received.',
    'mail_dispatched' => (bool)$mail_sent
]);
exit;
