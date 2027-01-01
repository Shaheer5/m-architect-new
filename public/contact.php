<?php
// public/contact.php - runs on GoDaddy cPanel hosting, no password needed.
const TO   = 'info@m-architectpvt.com';
const FROM = 'website@m-architectpvt.com';

header('Content-Type: application/json');

function reply($code, $body) {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

function field($key) {
    return trim((string)($_POST[$key] ?? ''));
}

function esc($text) {
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function row($label, $value) {
    return '<tr><td style="padding:12px 0;border-bottom:1px solid #e6ddd0;">'
         . '<div style="font:11px Consolas,monospace;letter-spacing:2px;color:#9a6a45;text-transform:uppercase;">' . $label . '</div>'
         . '<div style="font:15px Arial,sans-serif;color:#2c1a12;padding-top:4px;">' . $value . '</div>'
         . '</td></tr>';
}

function emailHtml($name, $email, $phone, $service, $message, $photos) {
    $link = '<a href="mailto:' . esc($email) . '" style="color:#2c1a12;">' . esc($email) . '</a>';
    $note = $photos ? "$photos site picture(s) attached" : 'No site pictures attached';

    return '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#ece7df;">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ece7df;"><tr><td align="center" style="padding:24px 12px;">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#faf7f2;">'

    // Header
    . '<tr><td style="background:#2c1a12;padding:28px 32px;">'
    . '<div style="font:bold 22px Arial,sans-serif;color:#ffffff;">M-Architect</div>'
    . '<div style="font:10px Consolas,monospace;letter-spacing:3px;color:#d6b987;padding-top:4px;">SOLUTION PROVIDERS</div>'
    . '</td></tr>'

    // Title
    . '<tr><td style="background:#5e3a28;padding:28px 32px;">'
    . '<div style="font:30px Georgia,serif;color:#f5eee4;">New project <i>enquiry</i></div>'
    . '<div style="font:14px Arial,sans-serif;color:#d6b987;padding-top:8px;">' . esc($service) . '</div>'
    . '</td></tr>'

    // Details
    . '<tr><td style="padding:16px 32px 8px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">'
    . row('Full name', esc($name))
    . row('Email', $link)
    . row('Phone', esc($phone))
    . row('Project type', esc($service))
    . '</table></td></tr>'

    // Brief
    . '<tr><td style="padding:16px 32px;">'
    . '<div style="font:11px Consolas,monospace;letter-spacing:2px;color:#9a6a45;padding-bottom:8px;">PROJECT BRIEF</div>'
    . '<div style="font:15px/1.6 Arial,sans-serif;color:#2c1a12;background:#ece7df;border-left:3px solid #d6b987;padding:16px;">' . nl2br(esc($message)) . '</div>'
    . '<div style="font:13px Arial,sans-serif;color:#9a6a45;padding-top:12px;">' . $note . '</div>'
    . '</td></tr>'

    // Button
    . '<tr><td style="padding:8px 32px 32px;">'
    . '<a href="mailto:' . esc($email) . '" style="display:inline-block;background:#d6b987;color:#2c1a12;font:bold 14px Arial,sans-serif;text-decoration:none;padding:14px 28px;border-radius:6px;">Reply to client</a>'
    . '</td></tr>'

    // Footer
    . '<tr><td style="background:#2c1a12;padding:20px 32px;font:12px Arial,sans-serif;color:#b98a63;">'
    . 'Sent from the contact form on www.m-architectpvt.com'
    . '</td></tr>'

    . '</table></td></tr></table></body></html>';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['error' => 'Method not allowed.']);

$name  = str_replace(["\r", "\n"], ' ', field('name'));
$email = filter_var(field('email'), FILTER_VALIDATE_EMAIL);
if ($name === '' || !$email) reply(400, ['error' => 'Please enter your name and a valid email.']);

$services = [
    'arch' => 'Architectural Design', 'interior' => 'Interior Design', 'db' => 'Design & Build',
    'viz' => '3D Visualization', 'pm' => 'Project Management', 'reno' => 'Renovation', 'other' => 'Other',
];
$service = $services[field('service')] ?? 'Not selected';

$attachments = '';
$count = 0;
$files = $_FILES['sitePictures'] ?? null;
if ($files) {
    foreach (array_slice($files['tmp_name'], 0, 8) as $i => $tmp) {
        if ($files['error'][$i] !== UPLOAD_ERR_OK) reply(400, ['error' => 'A picture failed to upload.']);
        if (mime_content_type($tmp) !== 'image/jpeg') reply(400, ['error' => 'Only pictures are allowed.']);
        $file = 'site-picture-' . (++$count) . '.jpg';
        $attachments .= "Content-Type: image/jpeg; name=\"$file\"\r\n"
                      . "Content-Disposition: attachment; filename=\"$file\"\r\n"
                      . "Content-Transfer-Encoding: base64\r\n\r\n"
                      . chunk_split(base64_encode(file_get_contents($tmp)))
                      . "\x00";
    }
}

$html = emailHtml($name, $email, field('phone') ?: 'Not given', $service, field('message') ?: 'Not given', $count);

$boundary = md5(uniqid('', true));
$body = "--$boundary\r\n"
      . "Content-Type: text/html; charset=UTF-8\r\n"
      . "Content-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($html));
foreach (array_filter(explode("\x00", $attachments)) as $part) {
    $body .= "--$boundary\r\n" . $part;
}
$body .= "--$boundary--";

$headers = "From: M-Architect Website <" . FROM . ">\r\n"
         . "Reply-To: $email\r\n"
         . "MIME-Version: 1.0\r\n"
         . "Content-Type: multipart/mixed; boundary=\"$boundary\"";

$subject = '=?UTF-8?B?' . base64_encode("New enquiry: $service - $name") . '?=';

if (!mail(TO, $subject, $body, $headers, '-f' . FROM)) {
    reply(500, ['error' => 'Could not send your message. Please try again.']);
}
reply(200, ['ok' => true]);