/**
 * Optional, task-specific English A2 listening/reading transfer skills and
 * connected-output production prompts for the 25 core A2 lessons
 * (5 A2 Foundation + 20 Everyday English). Stored out-of-band so
 * `SENTENCE_LESSONS` and `lib/englishSupplement/*` remain byte-identical.
 */
import type { A1SkillTask } from './languages/a1Skills';
import type { ProductionPrompt } from './productionPrompt';

export const ENGLISH_A2_PRODUCTION_REVISION = 'en-a2-production-v1';

export const ENGLISH_A2_SKILLS: Readonly<Record<string, readonly A1SkillTask[]>> = {
  'a2-foundation-past': [
    {
      kind: 'listening',
      passage: 'Last Saturday I visited my cousin in Bristol. We walked near the river while it was raining lightly, then we ate soup at a small café. I did not buy any souvenirs because the shops closed at five.',
      promptFa: 'گوینده چرا سوغاتی نخرید؟',
      choices: ['Because the shops closed at five', 'Because the café was closed', 'Because it rained all day'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «I did not buy any souvenirs because the shops closed at five.»',
    },
    {
      kind: 'reading',
      passage: 'Hi Sam, did you see the documentary last night? I stayed home after work and watched the second half. Yesterday morning I went to the library, so I was too tired to go out in the evening.',
      promptFa: 'نویسنده دیروز صبح کجا رفت؟',
      choices: ['To the cinema', 'To the library', 'To Sam’s house'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «Yesterday morning I went to the library.»',
    },
  ],
  'a2-foundation-future': [
    {
      kind: 'listening',
      passage: 'Next weekend I am going to paint my study room. On Friday evening I am meeting Sara at the station at six. If it rains on Sunday, I will stay inside and finish reading my book instead of cycling.',
      promptFa: 'اگر یکشنبه باران ببارد گوینده چه کار می‌کند؟',
      choices: ['Go cycling alone', 'Meet Sara at six', 'Stay inside and finish reading'],
      correctIndex: 2,
      explanationFa: 'در شرط نوع اول آمده: «If it rains on Sunday, I will stay inside and finish reading my book.»',
    },
    {
      kind: 'reading',
      passage: 'Notice: The bus leaves earlier tomorrow because of road repairs. We are going to open the office at eight instead of nine. If you need a lift, call Ali tonight and he will pick you up.',
      promptFa: 'دفتر فردا چه ساعتی باز می‌شود؟',
      choices: ['At eight', 'At nine', 'At six'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «We are going to open the office at eight instead of nine.»',
    },
  ],
  'a2-foundation-quantity': [
    {
      kind: 'listening',
      passage: 'We checked two suitcases at the shop. The blue one is lighter than the black one, and it is big enough for a week-long trip. The green bag was the cheapest, but it was too heavy to carry upstairs.',
      promptFa: 'کدام چمدان برای سفر یک‌هفته‌ای به اندازهٔ کافی بزرگ و سبک‌تر است؟',
      choices: ['The black one', 'The blue one', 'The green one'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «The blue one is lighter than the black one, and it is big enough for a week-long trip.»',
    },
    {
      kind: 'reading',
      passage: 'Shopping note: We have some rice and eggs, but we do not have any olive oil or milk. How many apples do we need for the pie? Six should be enough. Please check how much flour is left.',
      promptFa: 'کدام مورد در خانه موجود نیست؟',
      choices: ['Six apples', 'Rice and eggs', 'Olive oil and milk'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «we do not have any olive oil or milk.»',
    },
  ],
  'a2-foundation-experiences': [
    {
      kind: 'listening',
      passage: 'I have lived in Leeds for three years, and I have worked at the hospital since 2024. Have you ever visited York? I went there last spring, and I have never seen such a quiet old street.',
      promptFa: 'گوینده از چه سالی در بیمارستان کار می‌کند؟',
      choices: ['Since 2024', 'Since last spring', 'Since 2021'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «I have worked at the hospital since 2024.»',
    },
    {
      kind: 'reading',
      passage: 'Mina has already booked the train tickets, but she has not packed her bag yet. She has travelled across northern Italy twice before, and last year she spent four days in Verona.',
      promptFa: 'مینا کدام کار را هنوز انجام نداده است؟',
      choices: ['Booked the tickets', 'Packed her bag', 'Visited Verona'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «but she has not packed her bag yet.»',
    },
  ],
  'a2-foundation-advice': [
    {
      kind: 'listening',
      passage: 'Welcome to the gym. You must show your card at the front desk, and you must not bring glass bottles near the machines. You do not have to bring a towel because we lend clean ones. First, you should warm up for five minutes.',
      promptFa: 'آوردن کدام مورد لازم نیست؟',
      choices: ['Trainers', 'A gym card', 'A towel'],
      correctIndex: 2,
      explanationFa: '«You do not have to bring a towel» یعنی آوردن حوله الزامی نیست.',
    },
    {
      kind: 'reading',
      passage: 'When you have a cold, you should rest and drink warm water. If you have a high fever, you have to call the clinic. Remember: you must not share prescription medicine with anyone else.',
      promptFa: 'تفاوت «must not» در جملهٔ آخر چیست؟',
      choices: ['ممنوع است / نباید', 'توصیهٔ اختیاری است', 'لازم نیست'],
      correctIndex: 0,
      explanationFa: '«must not» بیانگر ممنوعیت است، نه نبودِ الزام («do not have to»).',
    },
  ],
  'everyday-managing-a-busy-day': [
    {
      kind: 'listening',
      passage: 'Hi Dana, I am running fifteen minutes late because the metro stopped between two stations. Could we move our meeting from half past two to three? I will text you again if traffic slows me down.',
      promptFa: 'گوینده می‌خواهد جلسه به چه ساعتی منتقل شود؟',
      choices: ['Half past two', 'Three o’clock', 'Two o’clock'],
      correctIndex: 1,
      explanationFa: 'در پیام می‌پرسد: «Could we move our meeting from half past two to three?»',
    },
    {
      kind: 'reading',
      passage: 'Today is tight: dentist appointment at ten, team check-in at half past twelve, and report deadline at four. I usually answer emails in the morning, so I will review your draft after lunch.',
      promptFa: 'مهلت تحویل گزارش چه ساعتی است؟',
      choices: ['Ten o’clock', 'Half past twelve', 'Four o’clock'],
      correctIndex: 2,
      explanationFa: 'در یادداشت آمده: «and report deadline at four.»',
    },
  ],
  'everyday-keeping-in-touch': [
    {
      kind: 'listening',
      passage: 'Hey Omar, how have you been lately? I have been busy with a new course for a few weeks. Would you like to meet for coffee this weekend? Saturday afternoon works for me, and I will send you the café address.',
      promptFa: 'گوینده کدام زمان را برای قهوه مناسب می‌داند؟',
      choices: ['Saturday afternoon', 'Sunday night', 'Friday morning'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «Saturday afternoon works for me.»',
    },
    {
      kind: 'reading',
      passage: 'Sorry for the late reply! It was great to hear from you again. Let us meet at Cedar Coffee on King Street at four. If anything changes, message me before noon.',
      promptFa: 'قرار است اگر برنامه‌ای عوض شد چه زمانی پیام بدهد؟',
      choices: ['Next week', 'Before noon', 'At four'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «message me before noon.»',
    },
  ],
  'everyday-sharing-an-experience': [
    {
      kind: 'listening',
      passage: 'Last October we took a night bus to the coast and stayed in a family guesthouse. Every morning we walked along the harbour and talked with local bakers. Since then, I have never forgotten the smell of fresh bread by the sea.',
      promptFa: 'آن‌ها هر صبح کجا قدم می‌زدند؟',
      choices: ['In the mountains', 'In a shopping mall', 'Along the harbour'],
      correctIndex: 2,
      explanationFa: 'در پیام آمده: «Every morning we walked along the harbour.»',
    },
    {
      kind: 'reading',
      passage: 'Two years ago I joined a cooking class in Izmir. At first I was nervous, but the teacher was very patient. I have used those recipes dozens of times since then, and I would like to go back next autumn.',
      promptFa: 'نویسنده چرا دوباره می‌خواهد برگردد؟',
      choices: ['Because the class was a good experience', 'Because he lost his recipes', 'Because he missed the bus'],
      correctIndex: 0,
      explanationFa: 'از کل روایت مشخص است کلاس تجربهٔ موفقی بوده و هنوز از دستورهای آن استفاده می‌کند.',
    },
  ],
  'everyday-comparing-choices': [
    {
      kind: 'listening',
      passage: 'Taking the train is faster than driving, and it is much less crowded before eight. The bus is cheaper, but the walk from the station matters more to me. I would choose the train if I had an early shift.',
      promptFa: 'کدام وسیله ارزان‌تر است اما گوینده برای شیفت صبح آن را انتخاب نمی‌کند؟',
      choices: ['The train', 'The bus', 'Driving'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «The bus is cheaper... I would choose the train if I had an early shift.»',
    },
    {
      kind: 'reading',
      passage: 'Flat A is closer to the park and just as bright as Flat B, while Flat B has a larger kitchen and lower rent. For me, quiet neighbours and low rent matter more than a five-minute walk.',
      promptFa: 'کدام ویژگی در دو آپارتمان برابر است؟',
      choices: ['The rent', 'The kitchen size', 'The brightness'],
      correctIndex: 2,
      explanationFa: 'عبارت «just as bright as» یعنی روشنایی هر دو برابر است.',
    },
  ],
  'everyday-cooking-at-home': [
    {
      kind: 'listening',
      passage: 'First, chop the onions and heat two spoons of oil in a large pot. Then add the tomatoes and cover the pot while the rice cooks. As soon as it softens, taste the sauce — it might need a little salt.',
      promptFa: 'چه زمانی باید سس را چشید؟',
      choices: ['As soon as it softens', 'After washing the pot', 'Before heating the oil'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «As soon as it softens, taste the sauce.»',
    },
    {
      kind: 'reading',
      passage: 'Quick lentil soup needs about twenty minutes to simmer. Stir it gently every five minutes so it does not stick. Could you squeeze half a lemon in just before we serve it?',
      promptFa: 'چرا باید هر پنج دقیقه سوپ را هم زد؟',
      choices: ['To cool it down', 'So it does not stick', 'To add more oil'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «so it does not stick» (تا ته نگیرد).',
    },
  ],
  'everyday-shopping-returns': [
    {
      kind: 'listening',
      passage: 'Hello, I bought these trainers last Tuesday, and they are a little too small. I still have the receipt, and they are unworn. Could I exchange them for a larger size, or get a refund to my card if you are out of stock?',
      promptFa: 'اگر سایز بزرگ‌تر موجود نباشد مشتری چه می‌خواهد؟',
      choices: ['A paper voucher only', 'A smaller pair', 'A refund to the card'],
      correctIndex: 2,
      explanationFa: 'در پیام می‌گوید: «or get a refund to my card if you are out of stock.»',
    },
    {
      kind: 'reading',
      passage: 'Return policy: Items in original condition may be exchanged or refunded within 28 days with a receipt. Card refunds usually take three to five working days to appear in your account.',
      promptFa: 'بازگشت وجه به کارت معمولاً چقدر طول می‌کشد؟',
      choices: ['Three to five working days', '28 days', 'One hour'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «three to five working days.»',
    },
  ],
  'everyday-money-and-budget': [
    {
      kind: 'listening',
      passage: 'I am trying to spend less this term because I am saving for a new laptop. Every Sunday I write down my expenses in a notebook. I stopped ordering takeaway on weekdays, so I can put aside a little more each month.',
      promptFa: 'گوینده برای پس‌انداز بیشتر کدام عادت را کنار گذاشته است؟',
      choices: ['Writing expenses down', 'Ordering takeaway on weekdays', 'Using a notebook'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «I stopped ordering takeaway on weekdays.»',
    },
    {
      kind: 'reading',
      passage: 'Monthly check: If I keep to my food budget and cut back on unused subscriptions, I will save enough by November without touching my emergency fund.',
      promptFa: 'نویسنده چه زمانی به هدف پس‌اندازش می‌رسد؟',
      choices: ['Next week', 'Last month', 'By November'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «I will save enough by November.»',
    },
  ],
  'everyday-teamwork-at-work': [
    {
      kind: 'listening',
      passage: 'This week I am responsible for checking the weekly schedule, and my coworker Nabil handles customer replies. When one of us is busy, we share the tasks. I will send you a short update before noon, so we stay ahead of schedule.',
      promptFa: 'چه کسی مسئول پاسخ به مشتری‌هاست؟',
      choices: ['Nabil', 'The manager', 'The speaker alone'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «and my coworker Nabil handles customer replies.»',
    },
    {
      kind: 'reading',
      passage: 'Hi team, could you check the updated slide deck by Thursday at three? Leave brief comments directly on the file so we can resolve everything before Friday’s call.',
      promptFa: 'مهلت بررسی فایل چه زمانی است؟',
      choices: ['Monday morning', 'Thursday at three', 'Friday evening'],
      correctIndex: 1,
      explanationFa: '«by Thursday at three» یعنی حداکثر تا ساعت ۳ پنج‌شنبه.',
    },
  ],
  'everyday-study-and-projects': [
    {
      kind: 'listening',
      passage: 'Our group is preparing a short presentation on solar energy. I am collecting the local figures, and Maya is making two simple charts. Each person will speak for two minutes, and we need to agree on the main points by Friday.',
      promptFa: 'هر نفر چند دقیقه قرار است صحبت کند؟',
      choices: ['Five minutes', 'Ten minutes', 'Two minutes'],
      correctIndex: 2,
      explanationFa: 'در پیام آمده: «Each person will speak for two minutes.»',
    },
    {
      kind: 'reading',
      passage: 'Tip for group slides: keep text short, explain one idea per chart, and practise reading aloud together once. Most students feel more confident after a quick timing run.',
      promptFa: 'متن برای افزایش اعتمادبه‌نفس قبل از ارائه چه پیشنهادی می‌دهد؟',
      choices: ['Do a quick timing run aloud together', 'Skip the charts', 'Add longer paragraphs'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «practise reading aloud together once... after a quick timing run.»',
    },
  ],
  'everyday-healthy-habits': [
    {
      kind: 'listening',
      passage: 'I am trying to get more sleep instead of staying up late watching videos. You do not have to run a marathon to feel better — walking twenty minutes a day and drinking enough water are small habits that are much easier to keep.',
      promptFa: 'گوینده دربارهٔ عادت‌های کوچک چه می‌گوید؟',
      choices: ['They are harder to start', 'They are easier to keep', 'They replace sleep'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «small habits that are much easier to keep.»',
    },
    {
      kind: 'reading',
      passage: 'If your shoulders feel stiff at a desk, you should stand up and stretch every hour. Take the stairs instead of the lift for one or two floors when you can.',
      promptFa: 'توصیهٔ متن برای کسانی که پشت میز می‌نشینند چیست؟',
      choices: ['Avoid drinking water', 'Sit still for four hours', 'Stand up and stretch every hour'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «you should stand up and stretch every hour.»',
    },
  ],
  'everyday-travel-changes': [
    {
      kind: 'listening',
      passage: 'Announcement: The 14:10 train to Manchester has been delayed by forty minutes due to a signal fault. Passengers who may miss a connection should speak to staff at Desk 3 to change their ticket at no extra cost.',
      promptFa: 'مسافرانی که ممکن است قطار بعدی را از دست بدهند باید کجا بروند؟',
      choices: ['Desk 3', 'The hotel lobby', 'Platform 14'],
      correctIndex: 0,
      explanationFa: 'در اعلان آمده: «should speak to staff at Desk 3.»',
    },
    {
      kind: 'reading',
      passage: 'Dear reception, our departure has been delayed, so we will arrive around 10 p.m. instead of 8 p.m. We have already booked room 204 for two nights — please keep our reservation open.',
      promptFa: 'مسافران حدود چه ساعتی می‌رسند؟',
      choices: ['Around 8 p.m.', 'Around 10 p.m.', 'The next afternoon'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «we will arrive around 10 p.m. instead of 8 p.m.»',
    },
  ],
  'everyday-email-and-messages': [
    {
      kind: 'listening',
      passage: 'Hello Reza, I received your email this morning, thank you. The first file did not open properly on my computer, so could you send me the latest version? I have attached my brief notes below and will reply within one working day.',
      promptFa: 'مشکل فایل اول چه بود؟',
      choices: ['It arrived last year', 'It was too short', 'It did not open properly'],
      correctIndex: 2,
      explanationFa: 'در پیام آمده: «The first file did not open properly on my computer.»',
    },
    {
      kind: 'reading',
      passage: 'Hi Leila, I have attached a new copy of the invoice with the corrected date. Please let me know if anything else is missing. Thanks again for catching that quickly.',
      promptFa: 'چه چیزی در نسخهٔ جدید فاکتور اصلاح شده است؟',
      choices: ['The date', 'The bank name', 'The phone number'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «with the corrected date.»',
    },
  ],
  'everyday-sharing-a-home': [
    {
      kind: 'listening',
      passage: 'My roommate and I take turns cleaning the kitchen. I usually do the dishes on Mondays and Wednesdays, and he takes out the rubbish before bed. We share the cost of basic supplies and keep a short list on the fridge.',
      promptFa: 'هم‌خانهٔ گوینده کدام کار را انجام می‌دهد؟',
      choices: ['Does dishes every day', 'Takes out the rubbish', 'Pays the full rent alone'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «and he takes out the rubbish before bed.»',
    },
    {
      kind: 'reading',
      passage: 'Quick note: We are nearly out of washing-up liquid and paper towels. Could you put the wet mugs away before leaving? I will pick up the supplies on my way home.',
      promptFa: 'چه کسی قرار است لوازم تمام‌شده را بخرد؟',
      choices: ['The neighbour', 'Nobody until next month', 'The writer on the way home'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «I will pick up the supplies on my way home.»',
    },
  ],
  'everyday-making-a-complaint': [
    {
      kind: 'listening',
      passage: 'Hello, the wooden desk I ordered arrived yesterday with a broken leg. I took a photo right away and kept the delivery note. I understand shipping accidents happen; however, we need a replacement part or a repair by next Monday.',
      promptFa: 'مشتری چه مدرکی از آسیب نگه داشته است؟',
      choices: ['A photo and the delivery note', 'Nothing', 'Only a phone number'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «I took a photo right away and kept the delivery note.»',
    },
    {
      kind: 'reading',
      passage: 'Thank you for contacting support. Please reply with your order number and one clear photo of the damage. We would be happy to send a replacement leg free of charge tomorrow morning.',
      promptFa: 'پشتیبانی چه راه‌حلی پیشنهاد کرده است؟',
      choices: ['Closing the account', 'Sending a free replacement leg', 'Charging a repair fee'],
      correctIndex: 1,
      explanationFa: 'در متن آمده: «send a replacement leg free of charge tomorrow morning.»',
    },
  ],
  'everyday-sharing-opinions': [
    {
      kind: 'listening',
      passage: 'What did you think of the film? In my opinion, the acting was stronger than I expected, although the ending was a little confusing. I liked the first half better than the second, and I would still recommend it to people who enjoy mysteries.',
      promptFa: 'کدام بخش فیلم از نظر گوینده کمی گیج‌کننده بود؟',
      choices: ['The opening scene', 'The acting', 'The ending'],
      correctIndex: 2,
      explanationFa: 'در پیام آمده: «although the ending was a little confusing.»',
    },
    {
      kind: 'reading',
      passage: 'I agree with you about the soundtrack — it reminded me of classic radio plays. However, I do not see the main character the same way; I found her decisions quite realistic.',
      promptFa: 'دو نفر در چه موردی هم‌نظر هستند؟',
      choices: ['The soundtrack', 'The main character', 'The ticket price'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «I agree with you about the soundtrack.»',
    },
  ],
  'everyday-facing-a-challenge': [
    {
      kind: 'listening',
      passage: 'The sudden wind made our hike harder than planned, and I am not used to walking on wet stones. There is not much drinking water left in the small bottle, so we may need to stop at the shelter together before it gets dark.',
      promptFa: 'چرا ممکن است قبل از تاریکی در پناهگاه توقف کنند؟',
      choices: ['Because it was too sunny', 'Because of the wind, wet stones and low water', 'Because they lost their tickets'],
      correctIndex: 1,
      explanationFa: 'باد، سنگ‌های خیس و کم بودن آب آشامیدنی دلیل توقف در پناهگاه است.',
    },
    {
      kind: 'reading',
      passage: 'Travel note: If the mountain pass feels too slippery, do not push ahead alone. We can reach a safe place sooner if we keep a steady pace and share the heavier bags.',
      promptFa: 'متن چه توصیه‌ای برای عبور ایمن دارد؟',
      choices: ['Leave all bags behind', 'Run ahead alone', 'Keep a steady pace and share heavier bags'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «if we keep a steady pace and share the heavier bags.»',
    },
  ],
  'everyday-making-a-plan': [
    {
      kind: 'listening',
      passage: 'The old plan did not work because nobody knew who booked the hall. A clear plan is very important for Saturday’s event. Let me share my idea: we can list three main tasks and try to get the team to agree before five.',
      promptFa: 'چرا برنامهٔ قبلی نتیجه نداد؟',
      choices: ['Nobody knew who booked the hall', 'The hall was too big', 'Everyone left early'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «because nobody knew who booked the hall.»',
    },
    {
      kind: 'reading',
      passage: 'People often have this problem when deadlines are unclear. Do you agree with splitting the checklist into setup, welcome desk, and clean-up? Reply yes or suggest a change.',
      promptFa: 'چک‌لیست قرار است به چند بخش تقسیم شود؟',
      choices: ['Two', 'Three', 'Five'],
      correctIndex: 1,
      explanationFa: 'سه بخش: setup، welcome desk و clean-up.',
    },
  ],
  'everyday-handling-a-misunderstanding': [
    {
      kind: 'listening',
      passage: 'I was sad when you left the meeting without saying anything, and I did not want to hide my feelings or stay angry. We should talk about this kindly — please listen before you answer. I am glad we are clearing this up today.',
      promptFa: 'هدف گوینده از این گفت‌وگو چیست؟',
      choices: ['To leave the team', 'To hide feelings', 'To clear up the misunderstanding kindly'],
      correctIndex: 2,
      explanationFa: 'در پیام آمده: «We should talk about this kindly... I am glad we are clearing this up today.»',
    },
    {
      kind: 'reading',
      passage: 'Thanks for telling me honestly. I had to leave early to catch a train for a family visit — I was not upset with your comment at all. I am really glad we cleared this up.',
      promptFa: 'نویسنده چرا زود از جلسه خارج شده بود؟',
      choices: ['To catch a train for a family visit', 'Because the room was hot', 'Because of the comment'],
      correctIndex: 0,
      explanationFa: 'در متن آمده: «I had to leave early to catch a train for a family visit.»',
    },
  ],
  'everyday-talking-about-weather': [
    {
      kind: 'listening',
      passage: 'It is very cold this morning, and there is thick fog on the ring road. They say it may rain heavily after three. Take a warm jacket and waterproof shoes, and we may need to leave twenty minutes earlier.',
      promptFa: 'پیش‌بینی هوا برای بعد از ساعت سه چیست؟',
      choices: ['Bright sunshine', 'Possible heavy rain', 'Extreme heat'],
      correctIndex: 1,
      explanationFa: 'در پیام آمده: «They say it may rain heavily after three.»',
    },
    {
      kind: 'reading',
      passage: 'Road advisory: Early fog should clear by ten, making driving safer. Do not forget your umbrella if you are walking home tonight — chilly winds are expected.',
      promptFa: 'مهِ صبحگاهی چه ساعتی باید برطرف شود؟',
      choices: ['At midnight', 'At three', 'By ten'],
      correctIndex: 2,
      explanationFa: 'در متن آمده: «Early fog should clear by ten.»',
    },
  ],
  'everyday-handling-an-emergency': [
    {
      kind: 'listening',
      passage: 'Hello, we need help near the north bridge. A storm knocked a tree across the road and two hikers are cold and cannot feel their fingers because of the wind. We are staying together inside our car, and I will send our exact location now.',
      promptFa: 'افراد الان در کجا منتظر امداد هستند؟',
      choices: ['Inside their car near the north bridge', 'Walking separately in the forest', 'At the train station'],
      correctIndex: 0,
      explanationFa: 'در پیام آمده: «near the north bridge... We are staying together inside our car.»',
    },
    {
      kind: 'reading',
      passage: 'Emergency operator checklist: state your location first, say how many people are in danger, keep sentences short and calm, and stay on the line until help arrives.',
      promptFa: 'در تماس اضطراری ابتدا باید چه چیزی گفت؟',
      choices: ['Your email address', 'Your exact location', 'A long story about yesterday'],
      correctIndex: 1,
      explanationFa: 'در چک‌لیست آمده: «state your location first.»',
    },
  ],
};

export const ENGLISH_A2_PRODUCTION: Readonly<Record<string, ProductionPrompt>> = {
  'a2-foundation-past': {
    speaking: 'آخر هفتهٔ گذشتهٔ خودت (یا یک آخر هفتهٔ خیالی) را در ۴ تا ۵ جمله تعریف کن: دو کار انجام‌شده (یک باقاعده و یک بی‌قاعده)، یک جمله با while و یک جملهٔ منفی با did not.',
    writing: '۱۸ تا ۲۵ واژه به انگلیسی دربارهٔ دیروز یا آخر هفتهٔ گذشته بنویس؛ شامل زمان مشخص، فعل بی‌قاعده، یک نفی با did not و یک پرسش با Did you ...؟',
    minWords: 18,
    checklist: [
      'پس از did / did not شکل سادهٔ فعل را نوشته‌ام (نه Did you saw)',
      'زمان مشخص گذشته (yesterday / last weekend) را با گذشتهٔ ساده آورده‌ام',
      'دست‌کم یک فعل بی‌قاعده (went/saw/ate/was) درست صرف شده است',
    ],
  },
  'a2-foundation-future': {
    speaking: 'برنامهٔ آخر هفتهٔ آینده را بگو: یک قصد از پیش‌تصمیم‌شده با going to، یک قرار با حال استمراری، یک تصمیم/پیش‌بینی با will و یک شرط نوع اول با if.',
    writing: '۱۸ تا ۲۵ واژه دربارهٔ برنامهٔ هفتهٔ آینده بنویس: یک going to، یک حال استمراری برای قرار، و یک جملهٔ شرطی If + present simple, ... will ... .',
    minWords: 18,
    checklist: [
      'در بخش if زمان حال ساده آورده‌ام (هرگز If it will...)',
      'پیش از going to فعل am/is/are را فراموش نکرده‌ام',
      'فرق قصد از پیش‌تعیین‌شده (going to) و وعده/پیش‌بینی (will) روشن است',
    ],
  },
  'a2-foundation-quantity': {
    speaking: 'دو وسیله در خانه یا دو کیف/کفش را مقایسه کن: از تفضیلی (-er/more ... than)، برترین (the -est/most)، too + صفت و صفت + enough استفاده کن.',
    writing: '۱۸ تا ۲۵ واژه دربارهٔ خرید یا مقایسهٔ دو کالا بنویس: some/any، یک پرسش How many/How much، یک مقایسه و یک عبارت با too یا enough.',
    minWords: 18,
    checklist: [
      'از تفضیلیِ دوتایی غلط (مثل more cheaper) پرهیز کرده‌ام',
      'جایگاه too (پیش از صفت) و enough (پس از صفت) درست است',
      'some در جملهٔ مثبت و any در منفی/پرسش به کار رفته است',
    ],
  },
  'a2-foundation-experiences': {
    speaking: 'دربارهٔ تجربه‌های زندگی‌ات حرف بزن: دو تجربه با have/has (ever/never/already/yet) بدون زمان مشخص، یک مدت با for/since و یک جملهٔ گذشتهٔ ساده با زمان مشخص.',
    writing: '۱۸ تا ۲۵ واژه بنویس که یک جملهٔ حال کامل (for/since یا already/yet) را در کنار یک جملهٔ گذشتهٔ ساده با زمان مشخص (last year) مقایسه کند.',
    minWords: 18,
    checklist: [
      'پس از have/has شکل سوم فعل آورده‌ام (نه have went)',
      'حال کامل را با زمان مشخص (yesterday/last year) ترکیب نکرده‌ام',
      'تمایز for (مدت) و since (نقطهٔ شروع) درست است',
    ],
  },
  'a2-foundation-advice': {
    speaking: 'برای یک مسافر تازه‌وارد یا دوست مریض راهنما بگو: دو توصیه با should، یک الزام با have to/must، یک ممنوعیت با must not و یک مورد غیرالزامی با do not have to.',
    writing: '۱۸ تا ۲۵ واژه راهنمای کوتاه بنویس با should، must not و do not have to و پیوندهای because/so یا first/then.',
    minWords: 18,
    checklist: [
      'پس از should/must حرف to نگذاشته‌ام',
      'تفاوت must not (ممنوع) و do not have to (لازم نیست) روشن است',
      'علت و نتیجه را با because یا so به هم وصل کرده‌ام',
    ],
  },
  'everyday-managing-a-busy-day': {
    speaking: 'پیام صوتی کوتاهی برای همکارت بفرست: بگو ۱۵ دقیقه دیر می‌رسی (running late)، دلیلش را بگو و مؤدبانه بخواه جلسه به ساعت سه جابه‌جا شود.',
    writing: '۲۲ تا ۳۰ واژه پیام هماهنگی بنویس: ساعت فعلی (مثل half past two)، درخواست جابه‌جایی با Could we move ... to ... و وعدهٔ خبر دادن با if.',
    minWords: 22,
    checklist: [
      'ساعت و حرف اضافهٔ to در move ... to درست است',
      'درخواست مؤدبانه با Could we/you آورده‌ام',
      'در شرط I will let you know if... از حال ساده استفاده کرده‌ام',
    ],
  },
  'everyday-keeping-in-touch': {
    speaking: 'به دوست قدیمی‌ات پیام بده: حالش را بپرس (How have you been lately?)، بگو چند هفته درگیر چه بودی، پیشنهاد قهوه بده و زمان و نشانی را هماهنگ کن.',
    writing: '۲۲ تا ۳۰ واژه پیام دوستانه بنویس شامل حال‌پرسی با حال کامل، مدت زمان با for، پیشنهاد Would you like to meet for coffee? و یک زمان مناسب (works for me).',
    minWords: 22,
    checklist: [
      'برای مدت زمان از for (نه since a few weeks) استفاده کرده‌ام',
      'عبارت‌های طبیعی How have you been و works for me را آورده‌ام',
      'پیشنهاد دیدار و ارسال نشانی روشن است',
    ],
  },
  'everyday-sharing-an-experience': {
    speaking: 'یک سفر یا کلاس به‌یادماندنی را تعریف کن: شروع با زمان مشخص (Last month/year)، دو-سه جملهٔ روایت گذشته و پایان با حال کامل (Since then / I have never forgotten...).',
    writing: '۲۲ تا ۳۰ واژه روایت کوتاه با ترتیب زمانی بنویس که با گذشتهٔ ساده پیش برود و با یک جملهٔ حال کامل و would like to تمام شود.',
    minWords: 22,
    checklist: [
      'گذشتهٔ ساده فقط برای رویدادهای زمان‌مشخص به کار رفته است',
      'در پایان، Since then را با حال کامل آورده‌ام',
      'ترتیب روایت (شروع، میانه، نتیجه) پیوسته است',
    ],
  },
  'everyday-comparing-choices': {
    speaking: 'دو راه رفت‌وآمد یا دو گزینهٔ خرید را مقایسه کن: بگو کدام ارزان‌تر/راحت‌تر/کم‌ازدحام‌تر است، کدام ویژگی برایت مهم‌تر است و با شرط if کدام را انتخاب می‌کنی.',
    writing: '۲۲ تا ۳۰ واژه مقایسه بین دو گزینه بنویس با تفضیلی، just as ... as یا less ...، I prefer ... because ... و یک جملهٔ انتخاب با if.',
    minWords: 22,
    checklist: [
      'ساختار I prefer X because ... (نه I like more) درست است',
      'از than در تفضیلی و as در just as ... as درست استفاده کرده‌ام',
      'دلیل انتخاب و معیار مهم‌تر (matters more) روشن است',
    ],
  },
  'everyday-cooking-at-home': {
    speaking: 'دستور پخت یک غذای ساده را در ۴ مرحله توضیح بده: First / Then با فعل‌های امری، یک زمان پخت با while یا as soon as و نظر دربارهٔ مزه.',
    writing: '۲۲ تا ۳۰ واژه دستور پخت ساده بنویس: افعال امری (chop/add/cover/taste)، while یا as soon as با حال ساده، و یک درخواست مؤدبانه با Could you.',
    minWords: 22,
    checklist: [
      'پس از while / as soon as زمان حال ساده آورده‌ام (هرگز will)',
      'اسم‌های مفرد قابل‌شمارش را با حرف تعریف (the onion / a pot) نوشته‌ام',
      'مراحل با ترتیب First / Then واضح‌اند',
    ],
  },
  'everyday-shopping-returns': {
    speaking: 'در فروشگاه کالایی که هفتهٔ پیش خریدی برگردان: مشکل اندازه را بگو، رسید را نشان بده و بپرس آیا می‌توانی تعویض (exchange) یا بازپرداخت به کارت (refund) بگیری.',
    writing: '۲۲ تا ۳۰ واژه پیام به فروشگاه بنویس: زمان خرید، مشکل (a little too small)، داشتن رسید، انتخاب exchange یا refund و پرسش How long does it take?.',
    minWords: 22,
    checklist: [
      'فرق exchange (تعویض کالا) و refund (بازگشت وجه) درست است',
      'ساختار a little too small و I paid by card درست به کار رفته است',
      'لحن درخواست مؤدبانه (Could I ...?) است',
    ],
  },
  'everyday-money-and-budget': {
    speaking: 'دربارهٔ مدیریت خرج ماهانه‌ات بگو: چه عادت ثابتی داری (حال ساده)، الان برای چه پس‌انداز می‌کنی (حال استمراری)، چه عادتی را قطع کردی (stopped + -ing) و یک شرط با budget.',
    writing: '۲۲ تا ۳۰ واژه دربارهٔ بودجهٔ ماهانه بنویس: تضاد حال ساده و حال استمراری، stopped + verb-ing، spend money on و یک جمله با If I keep to my budget....',
    minWords: 22,
    checklist: [
      'پس از stopped برای ترک عادت از -ing استفاده کرده‌ام',
      'حرف اضافهٔ spend ... on درست است',
      'عادت (حال ساده) از هدف جاری (حال استمراری) تفکیک شده است',
    ],
  },
  'everyday-teamwork-at-work': {
    speaking: 'در یک تماس کوتاه تیمی بگو مسئول چه بخشی هستی (responsible for + -ing)، همکارت چه بخشی را پیش می‌برد، کی آپدیت می‌فرستی و مهلت نهایی (by Thursday) چیست.',
    writing: '۲۲ تا ۳۰ واژه پیام کاری بنویس شامل responsible for + -ing، تقسیم کار با همکار، یک درخواست بررسی (Could you check...?) و مهلت با by.',
    minWords: 22,
    checklist: [
      'پس از responsible for شکل -ing یا اسم آورده‌ام',
      'برای مهلت نهایی از by (نه until) استفاده کرده‌ام',
      'وعدهٔ ارسال آپدیت با I will روشن است',
    ],
  },
  'everyday-study-and-projects': {
    speaking: 'برنامهٔ یک ارائهٔ گروهی را توضیح بده: هر نفر الان مشغول چه کاری است، هر سخنران چند دقیقه وقت دارد (Each person will...) و تا چه روزی باید روی نکات اصلی توافق کنید.',
    writing: '۲۲ تا ۳۰ واژه دربارهٔ پروژهٔ گروهی بنویس: حال استمراری برای نقش‌ها، each + فعل مفرد، need to agree on و مهلت تحویل با by.',
    minWords: 22,
    checklist: [
      'پس از each اسم و فعل مفرد آورده‌ام',
      'ساختار explain it to the group درست رعایت شده است',
      'تقسیم نقش‌ها، زمان ارائه و مهلت همگی ذکر شده‌اند',
    ],
  },
  'everyday-healthy-habits': {
    speaking: 'به دوستی که خسته است سه پیشنهاد سادهٔ روزمره بده: با should، instead of + -ing و do not have to (برای تأکید بر اینکه لازم نیست کار سختی کند).',
    writing: '۲۲ تا ۳۰ واژه توصیهٔ دوستانه دربارهٔ خواب، آب و تحرک بنویس: I am trying to...، instead of + -ing، should و do not have to.',
    minWords: 22,
    checklist: [
      'پس از instead of شکل -ing یا اسم آورده‌ام',
      'برای توصیهٔ دوستانه از should (نه must تحکمی) استفاده کرده‌ام',
      'تفاوت do not have to و must not رعایت شده است',
    ],
  },
  'everyday-travel-changes': {
    speaking: 'در ایستگاه قطار یا فرودگاه بگو قطار ۴۰ دقیقه تأخیر دارد (has been delayed)، ممکن است اتصال بعدی را از دست بدهی و مؤدبانه درخواست بررسی/تغییر بلیت کن.',
    writing: '۲۲ تا ۳۰ واژه پیام به هتل یا باجهٔ بلیت بنویس: اعلام تأخیر با حال کامل مجهول، احتمال با may، اشاره به رزرو قبلی و یک شرط با if.',
    minWords: 22,
    checklist: [
      'ساختار has been delayed by + مدت درست است',
      'از may + فعل ساده (نه might possible) استفاده کرده‌ام',
      'ساعت رسیدن جدید و درخواست نگه داشتن رزرو/تغییر بلیت روشن است',
    ],
  },
  'everyday-email-and-messages': {
    speaking: 'متن یک پیام کاری کوتاه و شفاف را بلند بگو: تأیید دریافت ایمیل صبح، اشاره به باز نشدن فایل قبلی، درخواست latest version و اشاره به فایل پیوست‌شده.',
    writing: '۲۲ تا ۳۰ واژه ایمیل کاری کوتاه بنویس با I received...، The file did not open...، I have attached...، latest version و زمان پاسخ (within one working day).',
    minWords: 22,
    checklist: [
      'واژهٔ latest (آخرین نسخه) به جای last درست به کار رفته است',
      'از I have attached و لحن کوتاه و مؤدبانه استفاده کرده‌ام',
      'درخواست اقدام و زمان پاسخ شفاف است',
    ],
  },
  'everyday-sharing-a-home': {
    speaking: 'توافق تقسیم کارهای خانه با هم‌خانه‌ات را توضیح بده: نوبت‌دهی (take turns)، کارهای ثابت هفتگی، تقسیم هزینهٔ لوازم و یک درخواست مؤدبانه با Could you.',
    writing: '۲۲ تا ۳۰ واژه یادداشت برای هم‌خانه بنویس: برنامهٔ هفتگی با حال ساده، فهرست لوازم تمام‌شده، share the cost of و یک درخواست با Could you.',
    minWords: 22,
    checklist: [
      'تطابق سوم‌شخص مفرد (-s) در حال ساده رعایت شده است',
      'عبارت take turns (+ -ing) درست به کار رفته است',
      'لحن یادداشت دوستانه و محترمانه است',
    ],
  },
  'everyday-making-a-complaint': {
    speaking: 'با پشتیبانی فروشگاه تماس بگیر و با لحن آرام و حل‌گرایانه بگو کالای تحویلی آسیب دیده، عکس و رسید تحویل داری و تا چه روزی قطعهٔ جایگزین یا تعمیر لازم است.',
    writing: '۲۲ تا ۳۰ واژه پیام شکایت مؤدبانه بنویس: توضیح مشکل در گذشتهٔ ساده، شواهد (photo / delivery note)، پیوند However و درخواست replacement یا repair با مهلت.',
    minWords: 22,
    checklist: [
      'لحن محترمانه و حل‌گرایانه است (I understand ... However ...)',
      'مشکل، شواهد و راه‌حل دقیق (replacement/repair) مشخص شده‌اند',
      'مهلت پاسخگویی یا ارسال با by آورده شده است',
    ],
  },
  'everyday-sharing-opinions': {
    speaking: 'نظرت را دربارهٔ یک فیلم یا کتاب بگو: با In my opinion، یک تضاد با although (بدون but)، مقایسه با انتظارت، موافقت یا مخالفت محترمانه و توصیه با I would recommend.',
    writing: '۲۲ تا ۳۰ واژه نقد کوتاه فیلم/کتاب بنویس شامل In my opinion، although (بدون but)، یک مقایسه و توصیه با I would recommend it to people who....',
    minWords: 22,
    checklist: [
      'although و but را هم‌زمان در یک جمله نیاورده‌ام',
      'از I agree / I do not agree (هرگز I am agree) استفاده کرده‌ام',
      'نظر با دلیل و مثال پشتیبانی شده است',
    ],
  },
  'everyday-facing-a-challenge': {
    speaking: 'موقعیت سخت یک سفر (مثل هوای بد یا کمبود آب) را توضیح بده: چه چیزی مسیر را سخت کرد (made ... hard)، به چه عادت نداری و چه تصمیم جمعی برای ایمنی گرفتید.',
    writing: '۲۲ تا ۳۰ واژه دربارهٔ مدیریت یک چالش سفر بنویس با made + object + adjective، not used to، not much + غیرقابل‌شمارش و یک شرط با if.',
    minWords: 22,
    checklist: [
      'ساختار X made Y + صفت درست به کار رفته است',
      'not much فقط برای اسم غیرقابل‌شمارش آمده است',
      'اقدام عملی و ایمن با may need to یا can مشخص است',
    ],
  },
  'everyday-making-a-plan': {
    speaking: 'یک برنامهٔ بهتر به گروه پیشنهاد بده: بگو برنامهٔ قبلی چرا کار نکرد، با Let me share my idea راه‌حل بده و در پایان نظر گروه را با Do you agree with ...؟ بپرس.',
    writing: '۲۲ تا ۳۰ واژه پیشنهاد برنامهٔ گروهی بنویس با need to make a clear plan، get + person + to + فعل، Let me + فعل ساده و پرسش تأیید.',
    minWords: 22,
    checklist: [
      'ساختار get someone to do something درست است',
      'پس از Let me فعل ساده بدون to آمده است',
      'حرف اضافهٔ agree with this plan درست است',
    ],
  },
  'everyday-handling-a-misunderstanding': {
    speaking: 'برای حل یک سوءتفاهم با دوست یا همکار، بدون لحن اتهامی بگو چه زمانی ناراحت شدی (I was sad when...)، بخواه با مهربانی حرف بزنید و با I am glad we cleared this up ببند.',
    writing: '۲۲ تا ۳۰ واژه گفت‌وگو یا پیام برای رفع سوءتفاهم بنویس با I was + صفت + when...، talk kindly، listen before you answer و جملهٔ پایانی مثبت.',
    minWords: 22,
    checklist: [
      'به جای لحن اتهامی (You always...) از بیان احساس با I was... استفاده کرده‌ام',
      'درخواست گوش دادن پیش از پاسخ روشن است',
      'پیام با رضایت و رفع سوءتفاهم (cleared this up) پایان می‌یابد',
    ],
  },
  'everyday-talking-about-weather': {
    speaking: 'هوای امروز را گزارش بده (دما و مه/باران)، پیش‌بینی را با They say it may... بگو و دو توصیهٔ عملی برای لباس و زمان حرکت به دوستت بده.',
    writing: '۲۲ تا ۳۰ واژه گزارش هوا و توصیه بنویس شامل It is + صفت، There is + اسم (fog/rain)، They say it may... و دو توصیه با Take / Don’t forget.',
    minWords: 22,
    checklist: [
      'تفاوت It is foggy/cold (صفت) و There is fog (اسم) رعایت شده است',
      'عبارت They say it may + فعل ساده (نه maybe rain) درست است',
      'دو توصیهٔ کاربردی دربارهٔ پوشش و حرکت آمده است',
    ],
  },
  'everyday-handling-an-emergency': {
    speaking: 'یک تماس تمرینی کوتاه و آرام با امداد اجرا کن: ابتدا مکان دقیق، سپس اتفاقی که افتاده، تعداد افراد و وضعیتشان (cannot feel...) و درخواست کمک (as soon as possible).',
    writing: '۲۲ تا ۳۰ واژه پیام تمرینی اضطراری بنویس: جملات کوتاه و روشن شامل مکان، حادثه در گذشتهٔ ساده، because of + اسم، ارسال موقعیت و as soon as possible.',
    minWords: 22,
    checklist: [
      'مکان دقیق و تعداد افراد پیش از جزئیات فرعی آمده است',
      'پس از because of اسم آورده‌ام (نه جمله)',
      'جملات کوتاه، شفاف و آرام هستند (تمرین آموزشی است)',
    ],
  },
};

export const isEnglishA2Authored = (id: string): boolean => id in ENGLISH_A2_PRODUCTION;
export const englishA2Production = (id: string): ProductionPrompt | undefined => ENGLISH_A2_PRODUCTION[id];
export const englishA2ProductionLabel = (id: string): 'A2' | undefined => (id in ENGLISH_A2_PRODUCTION ? 'A2' : undefined);
export const englishA2ProductionRevision = (id: string): string | undefined =>
  id in ENGLISH_A2_PRODUCTION ? ENGLISH_A2_PRODUCTION_REVISION : undefined;
export const englishA2Skills = (id: string): readonly A1SkillTask[] => ENGLISH_A2_SKILLS[id] ?? [];
