/* 題庫 Question bank (中文 + English)
 *
 * 三個難度（初階、中階、高階），每個難度 9 題，對應九宮格的 9 個格仔（順序 = 格仔 1 至 9）。
 * 參加者開始時先選難度，再由九宮格抽 3 題。
 * 修改題目：直接改下面的文字，儲存後重新整理網頁即可。每個難度必須保持 9 題。
 *
 *   icon     格仔上的小圖案
 *   q        題目
 *   options  四個選項（A、B、C、D 的順序）
 *   answer   正確答案的位置：0 = A，1 = B，2 = C，3 = D
 *   explain  解答說明
 *   en       英文版的 q、options、explain（選項次序必須與中文相同）
 *            English version; keep the options in the same order as the Chinese.
 */
// 每題作答時限（秒）。改成 0 即取消倒數計時。
window.QUIZ_TIME_LIMIT = 15;

window.QUIZ_LEVELS = [
  /* ---------------- 初階 Beginner ---------------- */
  {
    key: "easy", icon: "🌱",
    name: "初階", hint: "入門育嬰常識",
    en: { name: "Beginner", hint: "Baby-care basics" },
    questions: [
      {
        icon: "🍼",
        q: "新生兒一天要喝幾次奶？",
        options: ["3 次", "4 次", "5 次", "不限次數"],
        answer: 3,
        explain: "新生兒餵奶不限次數、不限時間，他要喝就給他喝，但每餐奶應間隔 2 小時以上。每餐母乳之間，通常間隔 2～3 小時；每餐配方奶之間則為 3～4 小時。",
        en: {
          q: "How many times a day should a newborn be fed milk?",
          options: ["3 times", "4 times", "5 times", "No limit"],
          explain: "There is no limit on how often or when a newborn is fed: feed whenever the baby wants milk, but leave at least 2 hours between feeds. Breastfeeds are usually 2 to 3 hours apart; formula feeds are 3 to 4 hours apart.",
        },
      },
      {
        icon: "😴",
        q: "寶寶睡覺時，哪一種睡姿最安全？",
        options: ["仰睡（面向上）", "俯睡（趴着睡）", "側睡", "哪種都一樣"],
        answer: 0,
        explain: "仰睡可以減低嬰兒猝死症的風險。寶寶應睡在平坦而結實的床褥上，床上不要放枕頭、厚被和毛公仔，亦不要蓋過寶寶的頭部。",
        en: {
          q: "Which sleeping position is safest for a baby?",
          options: ["On the back (face up)", "On the tummy (face down)", "On the side", "They are all the same"],
          explain: "Sleeping on the back lowers the risk of sudden infant death syndrome. Babies should sleep on a flat, firm mattress, with no pillows, thick quilts or soft toys in the cot, and nothing covering the baby's head.",
        },
      },
      {
        icon: "🍯",
        q: "以下哪一種食物，一歲以下的寶寶「不可以」吃？",
        options: ["蘋果蓉", "蜂蜜", "米糊", "南瓜蓉"],
        answer: 1,
        explain: "蜂蜜可能含有肉毒桿菌孢子，一歲以下寶寶的腸道尚未發育成熟，進食後有機會引致嬰兒肉毒中毒，所以滿一歲前不應進食蜂蜜。",
        en: {
          q: "Which of these foods must a baby under one year old NOT eat?",
          options: ["Apple puree", "Honey", "Rice cereal", "Pumpkin puree"],
          explain: "Honey may contain botulism spores. The gut of a baby under one is not yet mature, so eating honey can cause infant botulism. Babies should not have honey before their first birthday.",
        },
      },
      {
        icon: "🤗",
        q: "寶寶哭鬧不止時，以下哪一個做法「絕對不可以」？",
        options: ["抱起寶寶輕輕安撫", "檢查尿片是否濕了", "輕聲哼歌給寶寶聽", "用力搖晃寶寶"],
        answer: 3,
        explain: "用力搖晃會令寶寶腦部受創，引致「搖晃嬰兒綜合症」，後果可以非常嚴重。如果感到煩躁，可先把寶寶放在安全的床上，冷靜一下或請家人幫忙。",
        en: {
          q: "When a baby will not stop crying, which of these must you NEVER do?",
          options: ["Pick the baby up and soothe them gently", "Check whether the nappy is wet", "Hum softly to the baby", "Shake the baby hard"],
          explain: "Shaking a baby hard injures the brain and causes 'shaken baby syndrome', which can have very serious consequences. If you feel frustrated, put the baby down in a safe cot first, then calm down for a moment or ask a family member for help.",
        },
      },
      {
        icon: "📖",
        q: "爸媽可以從甚麼時候開始，和寶寶一起看圖書（親子共讀）？",
        options: ["寶寶識字之後", "寶寶出生後便可以", "寶寶一歲之後", "上幼稚園之後"],
        answer: 1,
        explain: "親子共讀愈早開始愈好！寶寶雖然未懂文字，但聽着爸媽的聲音、看着色彩豐富的圖畫，有助語言和腦部發展，更能增進親子感情。",
        en: {
          q: "When can parents start looking at picture books with their baby (shared reading)?",
          options: ["Once the baby can read", "Right from birth", "After the baby turns one", "After starting kindergarten"],
          explain: "The earlier shared reading starts, the better! A baby cannot understand words yet, but hearing mum and dad's voices and looking at colourful pictures helps language and brain development, and strengthens the bond between parent and child.",
        },
      },
      {
        icon: "🛁",
        q: "幫寶寶洗澡，水溫大約幾多度最合適？",
        options: ["約 25°C", "約 30°C", "約 38°C", "約 45°C"],
        answer: 2,
        explain: "洗澡水應接近體溫，約 37 至 38°C。預備時先放凍水、後加熱水，並用手肘或溫度計試水溫；任何時候都不可以讓寶寶獨自留在水中。",
        en: {
          q: "About what water temperature is best for bathing a baby?",
          options: ["About 25°C", "About 30°C", "About 38°C", "About 45°C"],
          explain: "Bath water should be close to body temperature, about 37 to 38°C. Run the cold water first and then add hot, and test it with your elbow or a thermometer. Never leave a baby alone in the water at any time.",
        },
      },
      {
        icon: "🚗",
        q: "寶寶乘坐私家車時，最安全的做法是？",
        options: ["大人抱着坐前座", "大人抱着坐後座", "坐在後座的嬰兒汽車安全座椅", "讓寶寶躺在後座"],
        answer: 2,
        explain: "即使車速不高，大人也無法在撞車時抱緊寶寶。寶寶應坐在後座、合適尺碼的嬰兒汽車安全座椅上；一歲以下的寶寶，座椅應面向車尾安裝。",
        en: {
          q: "What is the safest way for a baby to travel in a private car?",
          options: ["Held by an adult in the front seat", "Held by an adult in the back seat", "In an infant car seat on the back seat", "Lying on the back seat"],
          explain: "Even at low speed, an adult cannot hold on to a baby in a crash. A baby should ride on the back seat in an infant car seat of the right size; for babies under one, the seat should be fitted facing the rear of the car.",
        },
      },
      {
        icon: "💨",
        q: "餵奶後替寶寶「掃風」（拍嗝），主要目的是？",
        options: ["幫寶寶排出吞入胃裏的空氣", "令寶寶快些肚餓", "幫助寶寶長高", "令寶寶快些入睡"],
        answer: 0,
        explain: "寶寶吃奶時容易吞入空氣，令肚子脹、不舒服甚至吐奶。餵奶中途和餵完後，把寶寶直抱或讓他坐在大腿上，輕輕掃背，有助排出胃氣。",
        en: {
          q: "What is the main purpose of burping a baby after a feed?",
          options: ["To bring up air swallowed into the stomach", "To make the baby hungry sooner", "To help the baby grow taller", "To help the baby fall asleep faster"],
          explain: "Babies easily swallow air while feeding, which makes the tummy bloated and uncomfortable and can cause spitting up. During and after a feed, hold the baby upright or sit the baby on your lap and gently rub the back to help bring up wind.",
        },
      },
      {
        icon: "🗣️",
        q: "以下哪個做法，最能幫助寶寶的語言發展？",
        options: ["讓寶寶多看電視學說話", "多望着寶寶，跟他說話、回應他的聲音", "等寶寶懂得說話後才跟他傾談", "整天播放外語兒歌"],
        answer: 1,
        explain: "寶寶是從與人互動中學習語言的。爸媽多望着寶寶說話、唱歌、描述日常事物，並回應他的咿呀聲和表情，比任何電子產品都有效。",
        en: {
          q: "Which of these helps a baby's language development the most?",
          options: ["Letting the baby watch more TV to learn to talk", "Looking at the baby often, talking to them and responding to their sounds", "Waiting until the baby can talk before chatting with them", "Playing foreign-language children's songs all day"],
          explain: "Babies learn language by interacting with people. When parents look at their baby while talking, sing, describe everyday things, and respond to the baby's babbling and expressions, it works better than any electronic device.",
        },
      },
    ],
  },
  /* ---------------- 中階 Intermediate ---------------- */
  {
    key: "medium", icon: "⭐",
    name: "中階", hint: "考考你的細心",
    en: { name: "Intermediate", hint: "How careful are you?" },
    questions: [
      {
        icon: "🤱",
        q: "世界衞生組織建議，寶寶出生後首幾個月應以「全母乳」餵哺？",
        options: ["首 2 個月", "首 4 個月", "首 6 個月", "首 12 個月"],
        answer: 2,
        explain: "世界衞生組織建議寶寶出生後首 6 個月以全母乳餵哺；約 6 個月大開始逐步加入固體食物，同時可繼續餵哺母乳至 2 歲或以上。",
        en: {
          q: "For how many months after birth does the World Health Organization recommend 'exclusive breastfeeding'?",
          options: ["The first 2 months", "The first 4 months", "The first 6 months", "The first 12 months"],
          explain: "The World Health Organization recommends exclusive breastfeeding for the first 6 months after birth. From about 6 months, solid foods are introduced gradually, while breastfeeding can continue up to 2 years of age or beyond.",
        },
      },
      {
        icon: "🦷",
        q: "寶寶一般大約幾個月大，會長出第一顆乳齒？",
        options: ["約 1 個月", "約 6 個月", "約 18 個月", "約 24 個月"],
        answer: 1,
        explain: "大部分寶寶約 6 個月大長出第一顆乳齒，早一點或遲一點都屬正常。乳齒一長出來，就應該每天用紗布或幼童軟毛牙刷替寶寶清潔。",
        en: {
          q: "At about how many months do babies usually get their first baby tooth?",
          options: ["About 1 month", "About 6 months", "About 18 months", "About 24 months"],
          explain: "Most babies get their first baby tooth at about 6 months; a little earlier or later is still normal. As soon as teeth appear, clean them every day with gauze or a soft toddler toothbrush.",
        },
      },
      {
        icon: "📱",
        q: "兩歲以下的幼兒，每天可以看多久電子螢幕？",
        options: ["應盡量避免", "不超過 30 分鐘", "不超過 1 小時", "不超過 2 小時"],
        answer: 0,
        explain: "衞生署建議兩歲以下幼兒應盡量避免接觸電子螢幕（與家人視像通話除外）。這個階段，寶寶最需要的是與父母面對面互動、傾談和玩耍。",
        en: {
          q: "How much screen time can a child under two have each day?",
          options: ["Avoid it as far as possible", "No more than 30 minutes", "No more than 1 hour", "No more than 2 hours"],
          explain: "The Department of Health recommends that children under two avoid electronic screens as far as possible (video calls with family excepted). At this stage, what babies need most is face-to-face interaction, talking and play with their parents.",
        },
      },
      {
        icon: "🥛",
        q: "寶寶幾歲之後，才可以用全脂牛奶（鮮奶）代替母乳或配方奶？",
        options: ["6 個月", "9 個月", "1 歲", "3 歲"],
        answer: 2,
        explain: "一歲以下寶寶的腸道和腎臟未成熟，牛奶的鐵質亦不足，不適合作為主要奶類。滿 1 歲後，寶寶可以飲用全脂牛奶，並以均衡的固體食物為主要營養來源。",
        en: {
          q: "From what age can full-fat cow's milk (fresh milk) replace breast milk or formula?",
          options: ["6 months", "9 months", "1 year", "3 years"],
          explain: "The gut and kidneys of a baby under one are immature, and cow's milk does not contain enough iron, so it is not suitable as the main milk. After the first birthday, a child can drink full-fat cow's milk, with balanced solid foods as the main source of nutrition.",
        },
      },
      {
        icon: "🧸",
        q: "讓清醒的寶寶在大人看顧下「趴着玩」（Tummy Time），主要有甚麼好處？",
        options: ["幫助消化", "鍛鍊頸、肩和上身的肌肉", "令寶寶更快入睡", "預防感冒"],
        answer: 1,
        explain: "趴着玩可以鍛鍊寶寶頸部、肩膊和上身的肌肉，為日後抬頭、轉身和爬行打好基礎，亦可減少後腦扁平。記住：清醒時才趴着玩，睡覺時一定要仰睡。",
        en: {
          q: "What is the main benefit of letting an awake baby play on their tummy under adult supervision (Tummy Time)?",
          options: ["Helps digestion", "Strengthens the neck, shoulder and upper-body muscles", "Helps the baby fall asleep faster", "Prevents colds"],
          explain: "Tummy time strengthens the baby's neck, shoulder and upper-body muscles, laying the foundation for lifting the head, rolling over and crawling later on, and it can also reduce flattening of the back of the head. Remember: tummy play only when awake; always on the back for sleep.",
        },
      },
      {
        icon: "🫖",
        q: "沖調配方奶粉時，應該用哪一種水？",
        options: ["室溫的蒸餾水", "放涼了的冷開水", "煲滾後放涼至不低於 70°C 的熱水", "直接用水喉水"],
        answer: 2,
        explain: "奶粉並非無菌。應用煲滾後放涼不超過 30 分鐘、水溫不低於 70°C 的熱水沖調，以殺死奶粉中可能存在的細菌；餵哺前再把奶放涼至合適溫度。",
        en: {
          q: "What water should be used to make up infant formula?",
          options: ["Distilled water at room temperature", "Boiled water that has gone cold", "Boiled water cooled to no lower than 70°C", "Water straight from the tap"],
          explain: "Formula powder is not sterile. Use water that has been boiled and left to cool for no more than 30 minutes, so that it is no lower than 70°C, to kill any bacteria that may be in the powder; then cool the milk to a suitable temperature before feeding.",
        },
      },
      {
        icon: "🩹",
        q: "寶寶的臍帶殘端，一般在出生後多久會自然脫落？",
        options: ["1 至 2 天", "約 1 至 2 星期", "約 1 個月", "約 3 個月"],
        answer: 1,
        explain: "臍帶殘端通常在出生後 1 至 2 星期內自然乾燥脫落。期間應保持臍部清潔乾爽；如發現紅腫、流膿或有異味，應盡快求醫。",
        en: {
          q: "How long after birth does a baby's umbilical cord stump usually fall off on its own?",
          options: ["1 to 2 days", "About 1 to 2 weeks", "About 1 month", "About 3 months"],
          explain: "The cord stump usually dries up and falls off by itself within 1 to 2 weeks of birth. Keep the navel clean and dry in the meantime; if you notice redness and swelling, pus or a bad smell, see a doctor promptly.",
        },
      },
      {
        icon: "🪑",
        q: "寶寶大約幾個月大，可以不用扶持自己坐穩？",
        options: ["約 2 個月", "約 4 個月", "約 7 個月", "約 12 個月"],
        answer: 2,
        explain: "大部分寶寶約 6 至 8 個月大可以不用扶持自己坐穩。每個寶寶的發展步伐略有不同，如有疑問可向母嬰健康院的醫護人員查詢。",
        en: {
          q: "At about how many months can a baby sit steadily without support?",
          options: ["About 2 months", "About 4 months", "About 7 months", "About 12 months"],
          explain: "Most babies can sit steadily without support at about 6 to 8 months. Every baby develops at a slightly different pace; if you have concerns, ask the healthcare staff at a Maternal and Child Health Centre.",
        },
      },
      {
        icon: "🚽",
        q: "什麼時候開始為嬰兒戒片較合適？",
        options: ["1 歲前", "1 歲至 1 歲半", "當幼兒出現如廁準備訊號（一般約 18–36 個月）", "必須 2 歲前完成"],
        answer: 2,
        explain: "當幼兒能表達大小便需要、尿布保持乾爽時間變長等，便是開始如廁訓練的好時機。",
        en: {
          q: "When is a suitable time to start getting a baby out of nappies?",
          options: ["Before age 1", "Between age 1 and 1.5", "When the child shows signs of toilet readiness (usually around 18 to 36 months)", "It must be done before age 2"],
          explain: "When a child can express the need to pee or poo, stays dry in the nappy for longer, and so on, it is a good time to start toilet training.",
        },
      },
    ],
  },
  /* ---------------- 高階 Advanced ---------------- */
  {
    key: "hard", icon: "🏆",
    name: "高階", hint: "育嬰達人挑戰",
    en: { name: "Advanced", hint: "For baby-care experts" },
    questions: [
      {
        icon: "🫧",
        q: "新生寶寶出生第一天，胃容量大約有多大？",
        options: ["一粒波子（約 5–7 毫升）", "一個乒乓球", "一隻雞蛋", "一個橙"],
        answer: 0,
        explain: "出生第一天，寶寶的胃只有一粒波子般大（約 5–7 毫升），所以媽媽初期少量的初乳已經足夠。到第三天約如乒乓球，十天左右才約如一隻雞蛋。",
        en: {
          q: "About how big is a newborn's stomach on the first day of life?",
          options: ["A marble (about 5 to 7 ml)", "A ping-pong ball", "An egg", "An orange"],
          explain: "On the first day, a baby's stomach is only the size of a marble (about 5 to 7 ml), so the small amount of colostrum a mother produces at first is enough. By the third day it is about the size of a ping-pong ball, and only at around ten days is it about the size of an egg.",
        },
      },
      {
        icon: "⚖️",
        q: "寶寶出生後首幾天體重會稍為下降，一般下降多少仍屬正常？",
        options: ["不超過出生體重約 1%", "不超過出生體重約 10%", "不超過出生體重約 20%", "不超過出生體重約 30%"],
        answer: 1,
        explain: "寶寶出生後首幾天排出胎糞和水分，體重下降不超過出生體重約 10% 屬正常，通常在兩星期內回復出生時的體重。如下降過多，應請醫護人員評估餵哺情況。",
        en: {
          q: "A baby's weight drops a little in the first few days after birth. How much of a drop is generally still normal?",
          options: ["No more than about 1% of birth weight", "No more than about 10% of birth weight", "No more than about 20% of birth weight", "No more than about 30% of birth weight"],
          explain: "In the first few days, babies pass meconium and lose water, so a weight drop of no more than about 10% of birth weight is normal, and birth weight is usually regained within two weeks. If the drop is larger, ask healthcare staff to assess feeding.",
        },
      },
      {
        icon: "👶",
        q: "寶寶頭頂軟軟的「囟門」（前囟），一般大約幾歲前會閉合？",
        options: ["滿月前", "約 6 個月", "約 1 至 2 歲", "約 5 歲"],
        answer: 2,
        explain: "頭頂的前囟一般在 1 歲至 2 歲之間閉合；後腦的後囟則較早，約 2 至 3 個月已閉合。平日輕輕清洗和觸摸囟門並無問題，但要避免用力按壓或碰撞。",
        en: {
          q: "By about what age does the soft spot on top of a baby's head (the anterior fontanelle) usually close?",
          options: ["Before one month old", "About 6 months", "About 1 to 2 years", "About 5 years"],
          explain: "The anterior fontanelle on top of the head usually closes between 1 and 2 years of age; the posterior fontanelle at the back of the head closes earlier, at about 2 to 3 months. Gently washing and touching the fontanelle is fine, but avoid pressing hard or knocking it.",
        },
      },
      {
        icon: "🥩",
        q: "寶寶約 6 個月大開始進食固體食物時，應優先選擇含豐富哪一種營養素的食物？",
        options: ["鈣質", "鐵質", "維他命 C", "膳食纖維"],
        answer: 1,
        explain: "寶寶出生時體內儲存的鐵質，到約 6 個月大便會逐漸耗盡，所以開始加固時應優先選擇含豐富鐵質的食物，例如加鐵米糊、蛋黃、肉蓉、魚蓉和深綠色蔬菜。",
        en: {
          q: "When a baby starts solid foods at about 6 months, foods rich in which nutrient should come first?",
          options: ["Calcium", "Iron", "Vitamin C", "Dietary fibre"],
          explain: "The iron a baby is born with gradually runs out by about 6 months, so when starting solids, give priority to iron-rich foods such as iron-fortified rice cereal, egg yolk, pureed meat, pureed fish and dark green vegetables.",
        },
      },
      {
        icon: "🙈",
        q: "寶寶大約幾個月大開始，見到陌生人會害怕、哭鬧（俗稱「怕生」）？",
        options: ["約 1 個月", "約 3 個月", "約 8 個月", "約 2 歲"],
        answer: 2,
        explain: "寶寶約 6 至 9 個月大開始懂得分辨熟人和陌生人，出現「怕生」和分離焦慮，這是正常的情感發展。爸媽可以抱着寶寶、給他時間慢慢適應，不必勉強。",
        en: {
          q: "From about how many months do babies become afraid and cry when they see strangers ('stranger anxiety')?",
          options: ["About 1 month", "About 3 months", "About 8 months", "About 2 years"],
          explain: "At about 6 to 9 months babies begin to tell familiar people from strangers, and show 'stranger anxiety' and separation anxiety. This is normal emotional development. Parents can hold the baby and give them time to adjust slowly, without forcing them.",
        },
      },
      {
        icon: "💛",
        q: "新生嬰兒常見的「生理性黃疸」，通常在出生後第幾天開始出現？",
        options: ["出生後數小時內", "第 2 至 3 天", "第 2 個星期", "滿月之後"],
        answer: 1,
        explain: "生理性黃疸通常在出生後第 2 至 3 天出現，第 4 至 5 天最明顯，約 1 至 2 星期內逐漸消退。如出生 24 小時內已出現黃疸，或黃疸持續不退，必須盡快求醫。",
        en: {
          q: "On which day after birth does the common 'physiological jaundice' of newborns usually first appear?",
          options: ["Within hours of birth", "Day 2 to 3", "In the second week", "After one month"],
          explain: "Physiological jaundice usually appears on day 2 to 3 after birth, is most obvious on day 4 to 5, and fades gradually within about 1 to 2 weeks. If jaundice appears within 24 hours of birth, or does not go away, see a doctor promptly.",
        },
      },
      {
        icon: "🥚",
        q: "雞蛋、花生等較易致敏的食物，寶寶應該甚麼時候開始嘗試？",
        options: ["滿 1 歲之後", "滿 3 歲之後", "約 6 個月開始加固後，便可逐樣少量嘗試", "應該完全避免"],
        answer: 2,
        explain: "現時的建議是毋須延遲引入致敏食物。寶寶約 6 個月開始進食固體食物後，便可逐樣少量嘗試煮熟的雞蛋、花生醬等，每次只加一種新食物，並留意有否過敏反應。",
        en: {
          q: "When should babies start trying foods that more easily cause allergies, such as eggs and peanuts?",
          options: ["After age 1", "After age 3", "From about 6 months, once solids have started, a little of one food at a time", "They should be avoided completely"],
          explain: "Current advice is that there is no need to delay introducing allergenic foods. Once a baby starts solid foods at about 6 months, they can try small amounts of well-cooked egg, peanut butter and so on, adding only one new food each time and watching for any allergic reaction.",
        },
      },
      {
        icon: "💉",
        q: "在香港，初生嬰兒出生後會即時接種哪兩種疫苗？",
        options: ["卡介苗及乙型肝炎疫苗", "麻疹及水痘疫苗", "流感及肺炎球菌疫苗", "小兒麻痺及白喉疫苗"],
        answer: 0,
        explain: "根據香港兒童免疫接種計劃，初生嬰兒會在出生後接種卡介苗（預防結核病）和第一劑乙型肝炎疫苗，其後再按時間表到母嬰健康院接種其他疫苗。",
        en: {
          q: "In Hong Kong, which two vaccines are given to newborns right after birth?",
          options: ["BCG and hepatitis B vaccines", "Measles and chickenpox vaccines", "Influenza and pneumococcal vaccines", "Polio and diphtheria vaccines"],
          explain: "Under the Hong Kong Childhood Immunisation Programme, newborns receive the BCG vaccine (against tuberculosis) and the first dose of hepatitis B vaccine after birth, then go to a Maternal and Child Health Centre for the other vaccines according to the schedule.",
        },
      },
      {
        icon: "🤏",
        q: "寶寶大約幾個月大，會用拇指和食指拈起細小物件？",
        options: ["約 3 個月", "約 6 個月", "約 9 至 10 個月", "約 18 個月"],
        answer: 2,
        explain: "約 9 至 10 個月大，寶寶開始懂得用拇指和食指拈起小物件（鉗形抓握）。這時要特別小心，把鈕扣、硬幣、電池等細小物件收好，以防寶寶放入口中哽塞。",
        en: {
          q: "At about how many months can a baby pick up small objects with the thumb and index finger?",
          options: ["About 3 months", "About 6 months", "About 9 to 10 months", "About 18 months"],
          explain: "At about 9 to 10 months, babies begin to pick up small objects with the thumb and index finger (the pincer grasp). Take special care at this stage to put away small items such as buttons, coins and batteries, so the baby cannot put them in the mouth and choke.",
        },
      },
    ],
  },
];
