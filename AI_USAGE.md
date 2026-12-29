# AI Usage — Telegram Clone: Verification Code Screen

**Project:** Recreate 20 Telegram Screens Using React Native and AI  
**Screen:** 3 — Verification Code  
**Technology:** React Native, Expo Router, TypeScript, Expo Go

## أولًا: الطلب الموجّه إلى ChatGPT — User Request

بدي منك تكتبلي برومبت احترافي ومفصل لإنشاء شاشة **Verification Code** لتطبيق Telegram Clone باستخدام React Native وExpo Router وTypeScript.

بدي الشاشة تكون مشابهة لتصميم Telegram على أندرويد، وتحتوي على:

- رقم الهاتف اللي أدخله المستخدم في الشاشة السابقة.
- خمس خانات لإدخال رمز التحقق.
- الانتقال تلقائيًا إلى Chat List عند إدخال الرمز الصحيح `12345`.
- إظهار رسالة خطأ إذا الرمز غير صحيح.
- زر لتعديل رقم الهاتف.
- زر لمسح الرمز وإعادة إدخاله.
- تصميم مرتب ومتجاوب مع شاشة الموبايل باستخدام ألوان Telegram.

أعطيني برومبت إنجليزي كامل أقدر أستخدمه مع أداة ذكاء اصطناعي لتوليد الشاشة، ويكون فيه جميع الوظائف والتنقل، مش مجرد تصميم ثابت.

## ثانيًا: رد ChatGPT — AI-Generated Prompt
.
You are a senior React Native engineer. Build a fully functional "Verification Code" screen for a Telegram Clone app. It must have working state, validation, error handling and navigation, not just a static layout.

## PROJECT CONTEXT
- React Native with Expo (managed workflow), Expo Router, TypeScript in strict mode.
- Routes (adjust the paths if my project uses different names):
  - Phone number screen: app/(auth)/phone.tsx → "/phone"
  - Verification screen: app/(auth)/verify.tsx → "/verify" (build this one)
  - Chat List screen: app/chats.tsx → "/chats"
- Use functional components, hooks and StyleSheet.create.
- Use only React Native core, expo-router, react-native-safe-area-context and @expo/vector-icons. Do not add OTP or UI libraries.

## RECEIVING THE PHONE NUMBER
- Read `phoneNumber` with useLocalSearchParams<{ phoneNumber?: string }>().
- The previous screen navigates with an object, so the "+" sign is encoded correctly:
  router.push({ pathname: "/verify", params: { phoneNumber } })
- Display the number the user actually entered. Never hardcode it.
- If the param is missing, redirect to "/phone" with <Redirect />.

## LAYOUT (top to bottom)
Follow the clean, minimal style of Telegram for Android:
1. A top bar with a back arrow that does the same thing as "Edit phone number".
2. A centered circular icon (about 96px) in Telegram blue with a white chat/message icon from @expo/vector-icons.
3. Title: "Enter code" (22-24px, bold, centered).
4. Subtitle: "We've sent a verification code to" with the phone number below it in bold.
5. An "Edit phone number" text button in Telegram blue.
6. Five code boxes in a centered row.
7. An error message area with reserved height, so the layout does not jump.
8. A "Clear code" text button, disabled and dimmed when the code is empty.

## COLORS (define in one typed constant)
- Primary blue: #2AABEE
- Pressed blue: #229ED9
- Background: #FFFFFF
- Primary text: #222222
- Secondary text: #707579
- Box border: #DADCE0
- Error: #E53935

## CODE INPUT
- Store the code as a single string in state: const [code, setCode] = useState("").
- Use ONE transparent TextInput laid over five visual boxes. Do not use five separate TextInputs. This keeps typing, backspace, paste and SMS autofill reliable.
- TextInput settings: keyboardType="number-pad", autoFocus, caretHidden, textContentType="oneTimeCode", autoComplete="sms-otp" on Android and "one-time-code" on iOS.
- Sanitize input with text.replace(/\D/g, "").slice(0, 5). Do not set maxLength, because it can cut off pasted codes such as "12 345".
- Tapping any box focuses the input and opens the keyboard, even if the keyboard was dismissed earlier.
- Box states:
  - Default: grey border
  - Active (next digit to enter, while focused): 2px blue border
  - Filled: digit shown in the center
  - Error: red border on all boxes

## VERIFICATION LOGIC
- Define const CODE_LENGTH = 5 and const DEMO_CODE = "12345", with a comment saying this is demo-only and must be replaced by server-side verification in production.
- Verify automatically when the fifth digit is entered. There is no "Next" button.
- Correct code:
  - Dismiss the keyboard.
  - Clear the auth screens from the stack, then open the Chat List:
    if (router.canDismiss()) router.dismissAll();
    router.replace("/chats");
  - Android's back button must not return to the auth screens.
  - Guard with a ref so navigation runs only once.
- Wrong code:
  - Show "Invalid code. Please try again."
  - Turn all boxes red and play a short horizontal shake using Animated with useNativeDriver: true.
  - Keep the entered digits visible so the user can correct them or press "Clear code".
  - Remove the error as soon as the user changes the code.

## BUTTONS
- "Edit phone number": call router.back() if router.canGoBack() is true, otherwise router.replace("/phone"). The previously entered number should still be there when going back.
- "Clear code": empty the code, remove the error and refocus the input.
- Use Pressable with visible pressed feedback and a touch target of at least 48px.

## RESPONSIVENESS
- Calculate box size from useWindowDimensions(), accounting for horizontal padding and gaps, with a maximum of 56px. Nothing may overflow at 320px width.
- Limit the content width to about 420px and center it on tablets.
- Use SafeAreaView from react-native-safe-area-context, plus KeyboardAvoidingView and a ScrollView with keyboardShouldPersistTaps="handled", so the keyboard never covers the code boxes, error or buttons.
- Keep digits left-to-right even when the device uses an RTL language.

## ACCESSIBILITY
- Give the input and all buttons an accessibilityLabel, and set accessibilityRole="button" on the buttons.
- Announce errors with accessibilityLiveRegion="polite" on Android and AccessibilityInfo.announceForAccessibility on iOS.
- Hide the decorative boxes from screen readers.

## CODE QUALITY
- No `any`, no unused imports, no TODOs, no placeholder functions.
- Extract a typed, reusable CodeInput component.
- Comment only the non-obvious logic.

## OUTPUT
Return complete, runnable code for:
1. components/CodeInput.tsx
2. app/(auth)/verify.tsx
3. The exact navigation snippet to add to app/(auth)/phone.tsx
4. A minimal app/chats.tsx placeholder, only for use if I don't already have a Chat List screen

Put the file path above each code block. Do not omit or shorten any code.

## ACCEPTANCE CHECKLIST (verify before answering)
- [ ] The number from the previous screen is displayed, including "+"
- [ ] Entering or pasting 12345 opens the Chat List automatically
- [ ] Any other 5-digit code shows the error and does not navigate
- [ ] Editing the code after an error removes the error
- [ ] "Clear code" empties all boxes and refocuses the input
- [ ] "Edit phone number" returns to the phone screen
- [ ] The Android back button does not return to verification after success
- [ ] The layout works on small phones with the keyboard open
