// Firebase Setup - COMPLETE GUIDE

/*
ERROR: 404 NOT FOUND means your data doesn't exist in Firebase.

FOLLOW THESE EXACT STEPS:

1. Open Firebase Console:
   https://console.firebase.google.com/

2. Select Project: "mobile-programming-be30e"

3. Click "Realtime Database" in left menu

4. If you see "Create Database" button:
   - Click it
   - Select location (closest to you)
   - Click "Enable"

5. Once database is created, go to "Data" tab

6. You'll see an empty database. Click the "+" icon

7. Add this data:
   Key: contactInfo
   
   Then click the "+" under contactInfo and add:
   
   Key: phone      Value: +977-1-4123456
   Key: email      Value: info@ghumante.com
   Key: location   Value: Kathmandu, Nepal

8. Go to "Rules" tab and set:

   {
     "rules": {
       ".read": true,
       ".write": false
     }
   }

9. Click "Publish" to save rules

TESTING - Important!
Open in your browser and you should see JSON:
https://mobile-programming-be30e.firebaseio.com/contactInfo.json

If it shows permission denied or null, the setup is incomplete.

The database URL may include '-default-rtdb' (for new RTDB instances) — e.g. mobile-programming-be30e-default-rtdb.firebaseio.com.
Use the exact Database URL shown in your Firebase Console under Database URL.
*/

