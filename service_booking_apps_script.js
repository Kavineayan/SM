/**
 * ============================================================================
 * SAKTHI MOTORS — SERVICE BOOKING GOOGLE APPS SCRIPT WEB APP
 * Authorized Bajaj Motorcycle Dealership, Chinnamanur & Theni District
 * Email: sakthimotors2016@gmail.com
 * ============================================================================
 * 
 * INSTRUCTIONS:
 * 1. Open your Google Spreadsheet named "SAKTHI MOTORS - SERVICE BOOKINGS"
 * 2. Go to Extensions > Apps Script
 * 3. Paste this entire code into Code.gs
 * 4. Click Deploy > New deployment > Web app
 * 5. Execute as: "Me" | Who has access: "Anyone"
 * 6. Authorize access and copy the generated Web App URL.
 * 7. Paste that URL into script.js at: const SERVICE_BOOKING_API = "...";
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Prevent concurrency race conditions when multiple users book at the same time
  lock.tryLock(30000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var rawData = e.postData ? e.postData.contents : "{}";
    var data = JSON.parse(rawData);

    // Formatted timestamp in Indian Standard Time (IST)
    var timestamp = data.timestamp || Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");

    // 1. SAVE ROW TO GOOGLE SPREADSHEET (10 Columns)
    sheet.appendRow([
      timestamp,                    // Col A: Booking Timestamp
      data.name || "",              // Col B: Customer Name
      data.mobile || "",            // Col C: Mobile Number
      data.registration || "",      // Col D: Vehicle Registration Number
      data.model || "",             // Col E: Vehicle Model
      data.otherModel || "",        // Col F: Other Model Details
      data.serviceType || "",       // Col G: Service Type
      data.serviceDate || "",       // Col H: Preferred Service Date
      data.serviceHours || "",      // Col I: Service Operating Hours
      data.status || "New Request"  // Col J: Status
    ]);

    // 2. SEND INSTANT EMAIL NOTIFICATION TO DEALERSHIP
    var recipient = "sakthimotors2016@gmail.com";
    var subject = "🏍️ Service Booking: " + (data.name || "Customer") + " - " + (data.registration || "") + " (" + (data.serviceType || "") + ")";

    var emailHtml =
      "<div style='font-family: Arial, -apple-system, BlinkMacSystemFont, Roboto, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);'>" +
        "<div style='background-color: #1C2C5A; color: #ffffff; padding: 22px 24px; text-align: center; border-bottom: 3px solid #006DE1;'>" +
          "<h1 style='margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;'>SAKTHI MOTORS</h1>" +
          "<p style='margin: 6px 0 0; font-size: 13px; color: #cbd5e1; text-transform: uppercase; letter-spacing: 1px;'>New Service Appointment Request</p>" +
        "</div>" +
        "<div style='padding: 24px; background-color: #ffffff; color: #1e293b;'>" +
          "<p style='margin: 0 0 16px; font-size: 15px;'>A customer has submitted a new motorcycle service booking through your website:</p>" +
          "<table style='width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;'>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; width: 38%; color: #475569;'>Customer Name</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; color: #1C2C5A;'>" + (data.name || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Mobile Number</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700;'>" +
                "<a href='tel:" + (data.mobile || "") + "' style='color: #006DE1; text-decoration: none;'>📞 " + (data.mobile || "N/A") + "</a>" +
              "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Vehicle Reg. Number</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-family: monospace; font-size: 15px; font-weight: 700; color: #006DE1;'>" + (data.registration || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Vehicle Model</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #1e293b;'>" + (data.model || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Service Type</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; color: #d97706;'>" + (data.serviceType || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Preferred Date</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-weight: 700; color: #1e293b;'>" + (data.serviceDate || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Working Hours</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #475569;'>" + (data.serviceHours || "N/A") + "</td>" +
            "</tr>" +
            "<tr>" +
              "<td style='padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-weight: 600; color: #475569;'>Received At</td>" +
              "<td style='padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; color: #64748b;'>" + timestamp + "</td>" +
            "</tr>" +
          "</table>" +
          "<div style='background-color: #eff6ff; border-left: 4px solid #006DE1; padding: 12px 16px; border-radius: 4px; margin-bottom: 18px;'>" +
            "<p style='margin: 0; font-size: 13px; color: #1e3a8a; line-height: 1.5;'>" +
              "<strong>Next Action:</strong> Contact the customer at <a href='tel:" + (data.mobile || "") + "' style='color: #006DE1; font-weight: bold;'>" + (data.mobile || "") + "</a> to confirm slot availability and service bay allocation." +
            "</p>" +
          "</div>" +
          "<p style='margin: 0; font-size: 12px; color: #94a3b8; text-align: center;'>" +
            "Sent automatically from Sakthi Motors Official Website (services.html)" +
          "</p>" +
        "</div>" +
      "</div>";

    MailApp.sendEmail({
      to: recipient,
      subject: subject,
      htmlBody: emailHtml
    });

    // 3. RETURN SUCCESSFUL JSON RESPONSE
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Service booking recorded successfully"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
