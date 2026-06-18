# Mobile Automation - Calculator (Pixel 8) #
Source: https://f-droid.org/cs/packages/org.fossify.math/

Automated E2E test for the Fossify Calculator Beta app. 
The test performs 2 Scenarios a 2+3 and 8-3 calculation , verifies the result, and clears the display.

1. Prerequisites
Node.js: Ensure Node.js is installed.
Appium: Appium server must be configured.
Application: Install the Fossify Calculator (Math) APK on your Pixel 8 emulator.

2. Emulator
Launch: Start Pixel 8 via Android Studio.
Verification: Ensure the device is active by running command `adb devices`

3. Codebase
Test Logic: test/specs/test.e2e.js
UI Mapping: `view.xml`

4. Execution
Open terminal in VS Code (Terminal > New Terminal)
Run the test: `npx wdio run ./wdio.conf.js`

Screenshots from test results can find here: 
Moxymind_Tasks > Task_03_Mobile > test-results3 

`npx wdio run ./wdio.conf.js`
test_passed3
