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

> Create a complete, professional **Telegram Verification Code Screen** using React Native, Expo Router, and TypeScript for an Android Telegram UI Clone project.
>
> ### Design Requirements
> - Recreate the visual style of Telegram for Android.
> - Use a clean white background and Telegram blue (`#229ED9`) as the primary accent color.
> - Display a circular lock icon at the top.
> - Add the heading "Enter Code".
> - Show the phone number passed from the previous screen.
> - Include an "Edit phone number" action with a pencil icon.
> - Display five large, rounded verification-code boxes in a horizontal row.
> - Highlight the currently active code box.
> - Use responsive spacing, readable typography, and mobile-friendly touch targets.
>
> ### Functional Requirements
> 1. Retrieve the phone number using `useLocalSearchParams` from Expo Router.
> 2. Use React `useState` to manage verification-code input and validation errors.
> 3. Use one hidden `TextInput` to control the five visible code boxes.
> 4. Accept digits only, with a maximum of five characters.
> 5. Use the fixed demonstration verification code `12345`.
> 6. Automatically navigate to `/chats` using `router.replace()` when the correct code is entered.
> 7. Display "Incorrect code. Please try again." for an invalid code.
> 8. Include a button to clear the entered code and focus the input again.
> 9. Allow the user to return to the phone number screen.
> 10. Clearly indicate that this is a demo and no actual SMS will be sent.
>
> ### Technical Requirements
> - Use React Native functional components and TypeScript.
> - Use Expo Router for navigation.
> - Use `@expo/vector-icons` (Ionicons).
> - Use `StyleSheet.create()` for styling.
> - Use a correctly typed React ref for the hidden `TextInput`.
> - Use React Native APIs compatible with Expo SDK 58.
> - Do not use the removed `StatusBar.backgroundColor` property.
> - Do not integrate Firebase, real SMS verification, or backend services.
> - Make the code fully functional in Expo Go.
>
> ### Expected Output
> Provide the complete, ready-to-use source code for `src/app/verify.tsx`, including all imports, state management, validation logic, navigation, JSX, and styles.
>
> The final screen must be interactive and visually consistent with Telegram for Android.

## ثالثًا: طريقة عرض استخدام AI في الفيديو

**User Request → AI-Generated Prompt → Generated React Native Code → Running Verification Screen**

1. عرض طلب كتابة البرومبت في المحادثة، ثم البرومبت الإنجليزي الناتج أعلاه.
2. فتح الملف `src/app/verify.tsx` في VS Code وشرح كيف تم تنفيذ متطلبات الشاشة.
3. تشغيل التطبيق على Expo Go وفتح شاشة Verification Code.
4. تجربة إدخال رمز خاطئ، ثم مسحه، ثم إدخال الرمز التجريبي `12345` والانتقال إلى Chat List.
5. توضيح ما الذي استُخدم من مساعدة AI، وما الذي تم تعديله أو اختباره أثناء التطوير.

### ملاحظة توثيقية مهمة

صياغة **User Request** والبرومبت الإنجليزي أعلاه أُعدّا في محادثة لاحقة لتنظيم المثال وعرضه؛ **ليسا نقلًا حرفيًا لطلب إنشاء الصفحة من المحادثة الأصلية**. في التطوير السابق، أُرسل كود `verify.tsx` مع طلب «بدي تعديل كامل»، وقدّم ChatGPT نسخة معدّلة من الكود. إذا كان الفيديو سيصف البرومبت أعلاه على أنه استُخدم لتوليد الصفحة، يجب تشغيله فعليًا باستخدام أداة AI والاحتفاظ بناتجها الحقيقي، ثم شرح استخدامه أو تعديله؛ وإلا فالأدق عرضه بوصفه مثالًا على صياغة برومبت، مع عرض التفاعل الفعلي السابق لإثبات شرط المقرر.
