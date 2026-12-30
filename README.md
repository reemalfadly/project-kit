<div dir="rtl" align="right">

# عدّة مشروعك

بلقن عربي لـ Claude لأصحاب المشاريع الصغيرة. يسألك 4 أسئلة عن مشروعك، ويشرح لك 5 أدراج، ويمشي معاك 30 خطوة، من تسعير شغلك لين ترتيب يومك.

</div>

[![شاهد الفيديو](docs/media/watch.jpg)](https://reemalfadly.github.io/project-kit/#film)

<div dir="rtl" align="right">

**[شوف الفيديو، أقل من دقيقة](https://reemalfadly.github.io/project-kit/#film)** · [صفحة البلقن](https://reemalfadly.github.io/project-kit/)

## التركيب

### لغير المبرمجين: بالأزرار من تطبيق Claude أو claude.ai

1. افتح **Plugins** من القائمة، وإذا ما لقيتها فافتح **Customize** وبعدين **Plugins**
2. اضغط **Add** وبعدين **Add marketplace**، واكتب: <code dir="ltr">reemalfadly/project-kit</code>
3. يطلع لك **project-kit**، اضغط **Install**
4. شغّل **Sync automatically** مرة وحدة، عشان يوصلك كل تطوير من نفسه
5. ارجع للمحادثة، واكتب: **ابدأ العدّة**

### للمبرمجين: Claude Code

</div>

```
/plugin marketplace add reemalfadly/project-kit
/plugin install project-kit@project-kit
```

<div dir="rtl" align="right">

إذا طلب منك، اكتب <code dir="ltr">/reload-plugins</code>. وللتحديث التلقائي: <code dir="ltr">/plugin</code> ثم Marketplaces ثم project-kit ثم Enable auto-update. وبعدها اكتب: **ابدأ العدّة**

### ما عندك Claude؟

مجهز لك «عدّة مشروعك» برومبتات، انسخها والصقها بأي مساعد ذكي مجاني: [خذ البرومبتات](https://iconreem.com/project-kit)

## شنو يصير بعدها

</div>

![البلقن يشرح الأدراج الخمسة](docs/media/drawers.webp)

<div dir="rtl" align="right">

1. **يرحّب فيك ويسألك 4 أسئلة، سؤال سؤال:** اسم مشروعك، وشنو تقدّم، ومنو يشتري منك، ونبرة كلامك
2. **يشرح لك كل درج شنو فيه،** وتختار تبدي من الأول أو من الشي المستعجل عندك
3. **يمشي معاك خطوة خطوة:** يقول لك ليش تحتاج الخطوة، ويسأل عن الناقص، ويكتبها جاهزة للنسخ، وبعدها يقول لك شنو تسوي فيها
4. **يحفظ وين وصلت:** اكتب «كمّل العدّة» أي يوم، وتكمل من نفس المكان

تبي تجرّب بس؟ اكتب **مثال** لما يسألك عن اسم مشروعك.

| يسألك سؤال سؤال | يحسب ويقول لك شنو تسوي | يكتب بلهجتك |
|---|---|---|
| ![الأسئلة](docs/media/1-questions.jpg) | ![السعر](docs/media/3-price.jpg) | ![الرد](docs/media/4-reply.jpg) |

## شنو داخل كل درج

| الدرج | الخطوات |
|---|---|
| **1 الأساس** | احسب سعري، 3 باقات لخدمتي، وصف منتج يبيع، الأسئلة الشائعة لمنتجي، بايو الحساب، اختبر اسم منتجي |
| **2 المحتوى** | خطة محتوى لأسبوع، 10 هوكات لفكرة واحدة، سكربت ريل 20 ثانية، انقد سكربتي ثم حسّنه، كابشن بثلاث نسخ، حوّل منشورًا إلى كاروسيل، ستوريات يوم واحد |
| **3 العملاء** | رد على «كم السعر؟»، رد على «غالي»، متابعة عميل سأل ولم يشترِ، ردود على التعليقات، أسئلة العملاء تصير أفكارًا، رد على عميل غاضب |
| **4 البيع** | عرض موسمي بلا خسارة، ماذا أضيف لأرفع القيمة؟، قارن عرضي بعروض غيري، عرض مكتوب لعميل شركة، شكر بعد الشراء وطلب رأي |
| **5 التنظيم** | خطة يومي، ملاحظات الاجتماع تصير مهام، إجراء ثابت لمهمة متكررة، قائمة مراجعة قبل التسليم، لخّص ملفًا بما يخصني، تقرير أسبوعي من أرقامي |

مو لازم تحفظ أوامر، قلها بكلامك: «عميلة تسأل بكم، شنو أرد عليها؟» أو «احسب لي سعر الكيكة». واللي يحب الأوامر: <code dir="ltr">/project-kit:start</code> و<code dir="ltr">/project-kit:basics</code> و<code dir="ltr">/project-kit:content</code> و<code dir="ltr">/project-kit:customers</code> و<code dir="ltr">/project-kit:sales</code> و<code dir="ltr">/project-kit:organize</code>

## للعلم

- **معلوماتك على جهازك:** تنحفظ بمجلد «عدة-مشروعي» داخل مجلدك، وتقدر تعدّله أو تحذفه. وكلامك يقراه Claude مثل أي محادثة معاه
- **ما ينشر ولا يرسل شي:** يكتب لك، وأنت تنسخ وتقرر
- **ما يألّف أرقام:** اللي ناقص يسألك عنه، والسعر سعرك. ومع هذا راجع كل جواب قبل لا تستخدمه، لأنه ممكن يغلط
- **كل مشروع له مجلد:** عندك مشروعين؟ افتح لكل واحد مجلد
- **التحديث:** شغّل التحديث التلقائي وقت التركيب، ويوصلك كل تطوير

## الاستخدام والحقوق

استخدمه لمشروعك مثل ما تبي، حتى التجاري، واللي يطلع لك منه ملكك. بيعه أو إعادة رفعه باسم ثاني مو مسموح. التفاصيل في [LICENSE](LICENSE).

من [@iconReem](https://www.instagram.com/iconreem)

</div>

---

**In English:** an Arabic plugin for Claude that helps small-business owners price their work, plan content, answer customers, build offers and organise the week. It asks 4 questions, explains its 5 drawers, then guides the user through 30 steps, one at a time. Everything is saved in a local folder. It never posts or sends anything.
