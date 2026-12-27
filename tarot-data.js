/* =========================================================
   K-Tarot 2027 — Major Arcana (XXII) data & line art
   ========================================================= */
window.TAROT_CARDS = [
  {
    id: 0, roman: "0", ko: "바보", en: "The Fool",
    epKo: "열린 길", epEn: "The Open Road",
    kwKo: ["시작", "호기심", "자유"], kwEn: ["Beginnings", "Curiosity", "Trust"],
    revKwKo: ["망설임", "무모함", "준비"], revKwEn: ["Hesitation", "Recklessness", "Grounding"],
    upKo: "한 발이 절벽 끝에 걸쳐 있지만 얼굴은 하늘을 향해 있습니다. 계산을 접고 처음으로 발을 떼는 사람에게, 길은 걷기 시작한 뒤에 생깁니다.",
    upEn: "One foot hangs over the edge, yet the face is turned to the sky. For anyone who stops calculating and takes the first step, the road appears only after you walk.",
    revKo: "가방을 챙기느라 아직 한 발도 떼지 못했거나, 지도 없이 너무 멀리 뛰어들었을 때입니다. 용기와 무모함의 차이는 가방 안에 든 것 — 작은 준비 하나뿐입니다.",
    revEn: "You are either still packing and haven't moved, or you've leapt too far without a map. The line between courage and recklessness is one small thing in the bag: preparation."
  },
  {
    id: 1, roman: "I", ko: "마법사", en: "The Magician",
    epKo: "손안의 도구", epEn: "As Above, So Below",
    kwKo: ["의지", "실행", "재능"], kwEn: ["Will", "Craft", "Action"],
    revKwKo: ["산만함", "과장", "중단"], revKwEn: ["Scattered Will", "Overpromise", "Pause"],
    upKo: "책상 위에는 이미 네 가지 도구가 놓여 있습니다. 더 좋은 재료를 기다리지 말고, 지금 손에 쥔 것으로 첫 번째 주문을 외우세요. 이번 해의 성취는 '생각'이 아니라 '실행'에서 시작됩니다.",
    upEn: "All four tools already lie on the table. Don't wait for better materials — cast the first spell with what's in your hand. This year's achievement begins with execution, not intention.",
    revKo: "재능도 도구도 많은데 에너지가 여러 방향으로 새어 나갑니다. 멋진 계획을 늘리는 대신, 이번 주 안에 끝낼 수 있는 하나만 골라 끝까지 해보세요.",
    revEn: "Talent and tools abound, but your energy leaks in too many directions. Instead of adding another grand plan, pick one thing you can finish this week and actually finish it."
  },
  {
    id: 2, roman: "II", ko: "여교황", en: "The High Priestess",
    epKo: "베일과 달", epEn: "The Veil and the Moon",
    kwKo: ["직관", "침묵", "비밀"], kwEn: ["Intuition", "Silence", "Mystery"],
    revKwKo: ["소음", "불안", "놓친 신호"], revKwEn: ["Inner Noise", "Doubt", "Missed Signals"],
    upKo: "드러난 사실보다 그 아래 흐르는 물이 더 많은 것을 말해 줍니다. 지금은 답을 서둘러 말하기보다 조용히 듣고 기록할 때입니다. 밤에 떠오른 생각을 믿으세요.",
    upEn: "The water beneath the surface says more than the visible facts. This is a time to listen quietly and write things down rather than rush to answer. Trust the thought that arrives at night.",
    revKo: "다른 사람의 목소리가 너무 커서 자기 직관이 들리지 않습니다. 결정을 서두르기 전에 하루만 휴대폰을 내려놓고, 무엇이 남는지 확인해 보세요.",
    revEn: "Other voices are so loud that your own intuition can't be heard. Before deciding, put the phone down for a day and notice what remains."
  },
  {
    id: 3, roman: "III", ko: "여제", en: "The Empress",
    epKo: "가꾸는 정원", epEn: "The Garden",
    kwKo: ["풍요", "돌봄", "창작"], kwEn: ["Abundance", "Nurture", "Creation"],
    revKwKo: ["소진", "막힘", "자기방치"], revKwEn: ["Burnout", "Blocked Flow", "Neglect"],
    upKo: "심은 것이 자라는 계절입니다. 억지로 잡아당기지 않아도 결실이 오니, 몸과 마음에 충분한 물과 햇빛을 주세요. 이번 해의 아이디어는 돌보는 만큼 자랍니다.",
    upEn: "What you planted is growing. Fruit arrives without force — simply give your body and mind enough water and sun. This year's ideas grow exactly as much as you tend them.",
    revKo: "남을 돌보느라 정작 자기 화단에는 물을 주지 못했습니다. 창작이 막혔다면 재능이 아니라 휴식이 부족한 것입니다. 먼저 자신을 먹이세요.",
    revEn: "You've watered everyone else's garden but not your own. If creativity feels blocked, the missing ingredient isn't talent — it's rest. Feed yourself first."
  },
  {
    id: 4, roman: "IV", ko: "황제", en: "The Emperor",
    epKo: "돌로 쌓은 왕좌", epEn: "The Stone Throne",
    kwKo: ["질서", "책임", "기반"], kwEn: ["Structure", "Authority", "Discipline"],
    revKwKo: ["경직", "통제", "답답함"], revKwEn: ["Rigidity", "Control", "Strain"],
    upKo: "흙 위에 단단한 성벽을 쌓는 해입니다. 감정에 휩쓸리지 않고 규칙과 경계를 분명히 하면, 오래가는 기반이 만들어집니다. 당신이 기준을 세우는 사람입니다.",
    upEn: "A year to raise solid walls on firm ground. When you set clear rules and boundaries instead of drifting with moods, what you build lasts. You are the one who sets the standard.",
    revKo: "모든 것을 통제하려 할수록 주변은 숨죽입니다. 유연함은 약함이 아닙니다. 한 가지 규칙만 느슨하게 풀어도 잃어버리는 질서는 생각보다 적습니다.",
    revEn: "The harder you control everything, the quieter everyone around you becomes. Flexibility isn't weakness — loosen one rule and see how little order you actually lose."
  },
  {
    id: 5, roman: "V", ko: "교황", en: "The Hierophant",
    epKo: "오래된 열쇠", epEn: "The Old Key",
    kwKo: ["배움", "전통", "스승"], kwEn: ["Learning", "Tradition", "Mentor"],
    revKwKo: ["고정관념", "반항", "재정의"], revKwEn: ["Dogma", "Rebellion", "Reinvention"],
    upKo: "혼자 깨달으려 애쓰기보다, 이미 길을 지나간 사람의 지도를 받아들이세요. 책·스승·좋은 규칙이 이번 해의 지름길입니다. 기본기가 네 번째 카드의 열쇠가 됩니다.",
    upEn: "Rather than figuring everything out alone, accept the map of someone who has walked the road. A teacher, a book, or a good rule is this year's shortcut — fundamentals become the key.",
    revKo: "'원래 그렇게 하는 거야'라는 말이 이제는 답이 아닙니다. 자신의 기준으로 규칙을 다시 쓸 때입니다. 다만 버릴 것을 정하기 전에, 왜 생긴 규칙인지는 알아 두세요.",
    revEn: "'That's how it's always been done' no longer answers your question. Time to rewrite the rule in your own terms — but first learn why it existed before discarding it."
  },
  {
    id: 6, roman: "VI", ko: "연인", en: "The Lovers",
    epKo: "두 길 사이의 선택", epEn: "The Choice Between Two Roads",
    kwKo: ["선택", "연결", "진심"], kwEn: ["Choice", "Union", "Alignment"],
    revKwKo: ["망설임", "불일치", "유혹"], revKwEn: ["Indecision", "Misalignment", "Temptation"],
    upKo: "마음이 두 갈래로 갈라질 때, 정답은 더 좋아 보이는 쪽이 아니라 당신의 가치와 맞는 쪽입니다. 관계든 일이든, 진심을 숨기지 않는 선택이 사람을 가까이 데려옵니다.",
    upEn: "When the heart splits in two, the answer isn't the better-looking option but the one that matches your values. In love or work, a choice made without hiding your true heart brings people closer.",
    revKo: "결정을 미루는 사이 관계와 기회가 흐려집니다. 혹은 겉으로는 맞지만 속은 아닌 선택을 하고 있을지도 모릅니다. 스스로에게 정직하게 물어보세요 — 나는 무엇과 맞춰지고 싶은가.",
    revEn: "Delaying the decision blurs both the relationship and the chance. Or perhaps you're choosing what looks right but doesn't feel right. Ask yourself honestly: what do I actually want to align with?"
  },
  {
    id: 7, roman: "VII", ko: "전차", en: "The Chariot",
    epKo: "폭풍을 뚫는 전진", epEn: "Forward Through the Storm",
    kwKo: ["추진력", "승리", "집중"], kwEn: ["Drive", "Victory", "Focus"],
    revKwKo: ["표류", "조급함", "방향상실"], revKwEn: ["Drifting", "Recklessness", "Lost Heading"],
    upKo: "서로 반대 방향으로 끄는 두 마리를 한 방향으로 몰아가는 해입니다. 의심과 두려움을 없애지 못하더라도 고삐를 쥐고 앞으로 나아가세요. 움직임이 균형을 만듭니다.",
    upEn: "A year to drive two horses pulling opposite ways toward one destination. You needn't cure doubt or fear — just hold the reins and move. Motion creates balance.",
    revKo: "속도는 내는데 방향을 잃었습니다. 더 빨리 가기 전에, 이 전차가 어디로 가고 있는지 지도를 펼쳐 보세요. 잠시 멈추는 편이 가장 빠른 길일 수도 있습니다.",
    revEn: "You're moving fast but have lost the heading. Before going faster, unfold the map and ask where this chariot is headed. A short stop may be the fastest route."
  },
  {
    id: 8, roman: "VIII", ko: "힘", en: "Strength",
    epKo: "부드러운 손", epEn: "The Gentle Hand",
    kwKo: ["인내", "온화함", "용기"], kwEn: ["Patience", "Gentleness", "Courage"],
    revKwKo: ["자기부정", "조급함", "소진"], revKwEn: ["Self-Doubt", "Impatience", "Depletion"],
    upKo: "사자를 이기는 것은 힘이 아니라 쓰다듬는 손입니다. 화가 치밀 때 목소리를 낮추고, 두려울 때 천천히 한 걸음만 더 내디디세요. 조용한 용기가 가장 오래갑니다.",
    upEn: "The lion is tamed not by force but by a gentle hand. Lower your voice when anger rises, and take one slow step when fear shows up. Quiet courage lasts the longest.",
    revKo: "겉으로는 괜찮은 척하지만 안으로는 나 자신을 몰아붙이고 있습니다. 당신은 생각보다 이미 충분히 견뎌 왔습니다. 스스로를 야단치지 말고, 가장 친한 친구에게 하듯 말해 주세요.",
    revEn: "You look fine on the outside while pushing yourself hard on the inside. You've already endured more than you give yourself credit for. Stop scolding yourself — speak as you would to your closest friend."
  },
  {
    id: 9, roman: "IX", ko: "은둔자", en: "The Hermit",
    epKo: "산 위의 등불", epEn: "The Lantern on the Mountain",
    kwKo: ["성찰", "고요", "지혜"], kwEn: ["Introspection", "Solitude", "Wisdom"],
    revKwKo: ["고립", "회피", "침묵"], revKwEn: ["Isolation", "Avoidance", "Withdrawal"],
    upKo: "사람들 사이에서 답을 찾다 지쳤다면, 잠시 산으로 올라가 혼자만의 등불을 들어 보세요. 이번 해의 중요한 답은 조용한 방 안에서 천천히 밝아집니다.",
    upEn: "If searching for answers among people has worn you out, climb the mountain for a while and raise your own lantern. This year's important answer brightens slowly in a quiet room.",
    revKo: "혼자만의 시간이 어느새 세상과의 문을 닫는 벽이 되었습니다. 등불은 어둠을 견디라고 있는 것이 아니라, 다른 사람을 만나러 갈 때 들고 가라고 있는 것입니다.",
    revEn: "Time alone has quietly become a wall against the world. A lantern isn't for enduring the dark — it's for carrying out to meet someone."
  },
  {
    id: 10, roman: "X", ko: "운명의 수레바퀴", en: "Wheel of Fortune",
    epKo: "돌기 시작한 바퀴", epEn: "The Turning Point",
    kwKo: ["전환점", "기회", "순환"], kwEn: ["Turning Point", "Luck", "Cycles"],
    revKwKo: ["역풍", "반복", "때늦음"], revKwEn: ["Setback", "Repeating Cycle", "Wrong Timing"],
    upKo: "멈춰 있던 바퀴가 다시 돌기 시작합니다. 우연처럼 보이는 인연과 소식을 놓치지 마세요. 흐름이 좋을 때는 크게 베풀고, 나쁠 때는 오래 머물지 말고 중심을 잡으세요.",
    upEn: "The wheel that stood still begins to turn again. Don't miss the coincidence, the message, the chance meeting. When the tide is with you, be generous; when it turns, hold your center and don't stay long.",
    revKo: "같은 자리에서 같은 문제를 다시 만났다면, 그것은 운이 아니라 아직 배우지 못한 수업입니다. 타이밍을 원망하기보다 바퀴의 축을 바꿀 작은 행동 하나를 찾으세요.",
    revEn: "If you meet the same problem in the same place again, it isn't bad luck — it's a lesson not yet learned. Instead of blaming the timing, find one small action that changes the axle."
  },
  {
    id: 11, roman: "XI", ko: "정의", en: "Justice",
    epKo: "기울지 않는 저울", epEn: "The Balanced Scale",
    kwKo: ["균형", "책임", "진실"], kwEn: ["Balance", "Accountability", "Truth"],
    revKwKo: ["불공평", "회피", "편향"], revKwEn: ["Unfairness", "Avoidance", "Bias"],
    upKo: "감정과 사실을 저울에 올려놓고 공평하게 재는 해입니다. 미뤄 둔 결정이 있다면 지금 내리세요. 오래 보아도 변하지 않는 것이 당신이 서야 할 자리입니다.",
    upEn: "A year to place feeling and fact on the same scale and weigh them fairly. If a decision has been waiting, make it now. What stays true after a long look is where you should stand.",
    revKo: "한쪽으로 기운 저울 위에서 나는 애써 모른 척하고 있을 수 있습니다. 남을 심판하기 전에 내 몫의 책임을 먼저 확인하세요. 그것이 가장 어렵고, 가장 공정한 일입니다.",
    revEn: "Perhaps you are pretending not to see the scale tipped to one side. Before judging others, check your own share of responsibility — the hardest and fairest work there is."
  },
  {
    id: 12, roman: "XII", ko: "매달린 사람", en: "The Hanged Man",
    epKo: "멈춰서 보는 시선", epEn: "The Pause That Sees",
    kwKo: ["관점전환", "기다림", "내려놓음"], kwEn: ["New Perspective", "Pause", "Surrender"],
    revKwKo: ["정체", "미련", "헛된 기다림"], revKwEn: ["Stagnation", "Clinging", "Vain Waiting"],
    upKo: "거꾸로 매달려 있지만 얼굴에는 고요함이 있습니다. 밀어붙여 풀리지 않는 문제라면, 한 발 물러나 반대편에서 보세요. 멈춤은 포기가 아니라 다른 시선입니다.",
    upEn: "He hangs upside down, yet his face is calm. When pushing harder won't solve a problem, step back and look from the opposite side. Stillness isn't giving up — it's a different angle.",
    revKo: "기다림이 끝날 때까지 기다리는 일이 되었습니다. 내려놓기 어려운 것에 매달려 있다면, 오늘 스스로에게 물어보세요 — 이건 인내인가, 습관인가.",
    revEn: "Waiting has become a way of waiting forever. If you're clinging to something hard to release, ask yourself today: is this patience, or is it habit?"
  },
  {
    id: 13, roman: "XIII", ko: "죽음", en: "Death",
    epKo: "계절 끝의 문", epEn: "The Door at the End of the Season",
    kwKo: ["종결", "변신", "새싹"], kwEn: ["Endings", "Transformation", "Rebirth"],
    revKwKo: ["미련", "지연", "낡은 껍질"], revKwEn: ["Resistance", "Delay", "Old Shell"],
    upKo: "죽음의 카드는 끝이 아니라 문입니다. 더 이상 당신에게 맞지 않는 습관·관계·일을 보내 주는 계절이에요. 떠나보내는 자리에 다음 계절의 씨앗이 이미 놓여 있습니다.",
    upEn: "The Death card is not an end but a doorway. This is a season to let go of the habit, relationship, or job that no longer fits. Where something leaves, next season's seed has already been placed.",
    revKo: "끝난 것을 끝났다고 인정하지 않으려는 마음이 새 계절을 늦추고 있습니다. 병든 가지를 붙잡고 있을수록 나무 전체가 지칩니다. 천천히, 그러나 분명히 놓아 주세요.",
    revEn: "Refusing to call something finished delays the next season. The longer you hold a dying branch, the more the whole tree tires. Let go — slowly, but clearly."
  },
  {
    id: 14, roman: "XIV", ko: "절제", en: "Temperance",
    epKo: "연금술사의 두 잔", epEn: "The Alchemist's Cups",
    kwKo: ["조화", "절제", "회복"], kwEn: ["Harmony", "Moderation", "Healing"],
    revKwKo: ["불균형", "과잉", "조급함"], revKwEn: ["Imbalance", "Excess", "Impatience"],
    upKo: "두 잔 사이로 물이 오가는 것처럼, 서로 다른 두 세계를 섞어 새것을 만드는 해입니다. 극단 대신 적당함을 택하고, 매일의 작은 루틴으로 몸과 마음의 온도를 맞추세요.",
    upEn: "Like water passing between two cups, this year blends two different worlds into something new. Choose moderation over extremes, and use small daily rituals to tune your body and mind.",
    revKo: "일도 감정도 한쪽으로 기울어 넘치기 직전입니다. 지금 필요한 것은 더 많이 해내는 것이 아니라, 덜어내고 시간을 넉넉히 두는 일입니다.",
    revEn: "Work and emotion tilt to one side, close to overflowing. What you need now isn't more output but less — and more time around it."
  },
  {
    id: 15, roman: "XV", ko: "악마", en: "The Devil",
    epKo: "느슨한 황금 사슬", epEn: "The Golden Chain",
    kwKo: ["집착", "유혹", "속박"], kwEn: ["Attachment", "Temptation", "Bondage"],
    revKwKo: ["해방", "끊어냄", "재발주의"], revKwEn: ["Release", "Breakthrough", "Vigilance"],
    upKo: "쇠사슬은 생각보다 느슨하게 채워져 있습니다. 습관적인 욕망이나 두려움이 당신을 묶고 있다면, 먼저 그것의 이름을 정확히 불러 주세요. 이름을 붙이는 순간 사슬은 반쯤 풀립니다.",
    upEn: "The chain is looser than it looks. If habit, craving, or fear is holding you, first call it by its exact name. The moment something is named, the chain is half undone.",
    revKo: "오래된 습관이나 관계에서 벗어날 힘이 생기는 해입니다. 다만 굴레는 조용히 다시 다가오므로, 당신을 붙잡던 신호를 알아 두고 미리 피해 가세요.",
    revEn: "The strength to walk out of an old habit or bond arrives this year. But old chains return quietly — learn the signal that hooked you and steer around it in advance."
  },
  {
    id: 16, roman: "XVI", ko: "탑", en: "The Tower",
    epKo: "길을 비추는 번개", epEn: "The Lightning That Clears",
    kwKo: ["붕괴", "각성", "해방"], kwEn: ["Upheaval", "Awakening", "Release"],
    revKwKo: ["불안", "균열", "위기회피"], revKwEn: ["Aftershock", "Small Cracks", "Avoidance"],
    upKo: "번개는 오래 쌓아 올린 허구의 탑을 무너뜨립니다. 무서워 보이지만, 무너진 자리에는 진짜 기반을 세울 공간이 생깁니다. 흔들릴 때 가장 본질적인 것이 남습니다.",
    upEn: "Lightning brings down the tower built on shaky ground. It looks frightening, but where it falls, space opens for a true foundation. When things shake, only the essential remains.",
    revKo: "무너질까 봐 탑을 붙잡고 있거나, 이미 금이 간 것을 모른 척하고 있습니다. 작은 균열을 지금 살펴보면 큰 붕괴를 피할 수 있습니다.",
    revEn: "You may be holding up a tower afraid it will fall — or ignoring cracks that already show. Tend to the small crack now and you can avoid the big collapse."
  },
  {
    id: 17, roman: "XVII", ko: "별", en: "The Star",
    epKo: "비 갠 뒤의 빛", epEn: "The Quiet Light After Rain",
    kwKo: ["희망", "치유", "영감"], kwEn: ["Hope", "Healing", "Inspiration"],
    revKwKo: ["회의", "소진", "불신"], revKwEn: ["Discouragement", "Drought", "Self-Doubt"],
    upKo: "폭풍이 지나간 밤하늘에 별이 가장 맑게 보입니다. 상처를 서둘러 덮지 말고 천천히 아물게 두세요. 이번 해에는 당신만의 빛나는 아이디어가 다시 돌아옵니다.",
    upEn: "Stars shine clearest in the sky after a storm. Don't rush to cover your wounds — let them heal slowly. This year your own bright idea returns.",
    revKo: "별이 보이지 않는 것이 아니라 고개를 숙이고 있는 것입니다. 큰 계획이 흔들린다면, 오늘 밤 다시 고개를 들어 당신을 오래 빛내 온 작은 것을 떠올려 보세요.",
    revEn: "The stars haven't vanished — you're just looking down. If big plans waver, lift your head tonight and remember the small thing that has always made you glow."
  },
  {
    id: 18, roman: "XVIII", ko: "달", en: "The Moon",
    epKo: "두 탑 사이의 길", epEn: "The Path Between Two Towers",
    kwKo: ["꿈", "불안", "무의식"], kwEn: ["Dreams", "Uncertainty", "Intuition"],
    revKwKo: ["혼란", "착각", "불면"], revKwEn: ["Confusion", "Illusion", "Anxiety"],
    upKo: "달빛 아래 길은 흐릿하고 그림자는 길어 보입니다. 이 시기에는 확신보다 감각이 더 정확합니다. 서두르지 말고, 물이 흔들릴 때 잠잠해지기를 기다리세요.",
    upEn: "Under moonlight the road is dim and shadows stretch long. In this phase, feeling is more accurate than certainty. Don't rush — wait for the water to settle.",
    revKo: "두려움이 실제 모습보다 크게 부풀어 보입니다. 혹은 보이는 것이 전부가 아닐 수도 있습니다. 중요한 결정은 밤이 아니라 아침의 맑은 눈으로 다시 확인하세요.",
    revEn: "Fear looks bigger than what's really there — or what you see may not be the whole picture. Check important decisions again in the clear morning light, not at night."
  },
  {
    id: 19, roman: "XIX", ko: "태양", en: "The Sun",
    epKo: "그림자 없는 시간", epEn: "The Unshadowed Hour",
    kwKo: ["기쁨", "성취", "활력"], kwEn: ["Joy", "Success", "Vitality"],
    revKwKo: ["과로", "미뤄진 기쁨", "흐림"], revKwEn: ["Overwork", "Delayed Joy", "Dimming"],
    upKo: "해가 가장 높이 오른 시간입니다. 오래 애쓴 일이 햇빛 아래 드러나고, 웃음이 다시 자연스러워집니다. 기쁨을 미루지 말고, 좋은 소식은 함께 나누세요.",
    upEn: "The sun is at its height. Long efforts come into the light and laughter returns easily. Don't postpone joy — share good news with others.",
    revKo: "빛이 있는데도 창문을 가리고 있을 수 있습니다. 완벽해진 다음에 쉬겠다고 미루지 말고, 오늘 작은 즐거움 하나를 일부러 챙기세요. 기쁨도 연습입니다.",
    revEn: "The light is there, but perhaps the curtains are drawn. Don't wait for everything to be perfect before you rest — choose one small pleasure today. Joy is also a practice."
  },
  {
    id: 20, roman: "XX", ko: "심판", en: "Judgement",
    epKo: "오래 울린 부름", epEn: "The Call You've Been Hearing",
    kwKo: ["소명", "결단", "부활"], kwEn: ["Calling", "Awakening", "Reckoning"],
    revKwKo: ["자기비판", "미루기", "후회"], revKwEn: ["Self-Judgment", "Procrastination", "Regret"],
    upKo: "멀리서 오래 울린 나팔 소리가 이제는 가까워졌습니다. 미뤄 온 결단, 다시 시작하려던 일을 세상에 꺼내 놓을 때입니다. 과거의 실패는 사면이고, 지금이 두 번째 기회입니다.",
    upEn: "The trumpet that sounded from far away is close now. It's time to bring out the decision you've postponed and the work you meant to restart. Past failures are pardoned — this is the second chance.",
    revKo: "남의 시선보다 자신의 재판정이 더 엄격합니다. '이미 늦었다'는 생각이 부르는 소리를 가로막고 있습니다. 늦은 시작도 시작입니다 — 오늘 첫 줄을 써 보세요.",
    revEn: "Your own inner court is harsher than any audience. The thought 'it's already too late' is drowning out the call. A late start is still a start — write the first line today."
  },
  {
    id: 21, roman: "XXI", ko: "세계", en: "The World",
    epKo: "완성의 월계관", epEn: "The Wreath of Completion",
    kwKo: ["완성", "통합", "여행"], kwEn: ["Completion", "Wholeness", "Journey"],
    revKwKo: ["미완성", "서두름", "남은 매듭"], revKwEn: ["Unfinished", "Rushing", "Loose Ends"],
    upKo: "긴 여정의 마지막 조각이 맞춰지는 해입니다. 시작한 것을 매듭짓고, 멀리 떠나 새로운 세계를 직접 만나 보세요. 끝까지 온 당신을 축하할 자격이 있습니다.",
    upEn: "The last piece of a long journey clicks into place. Finish what you started and travel far to meet a new world in person. You've earned the right to celebrate how far you came.",
    revKo: "끝이 코앞인데 마지막 한 장을 미루고 있습니다. 새 일을 벌이기 전에 남은 매듭 하나만 정리하세요. 완성은 완벽이 아니라 '끝냈다'는 사실에서 옵니다.",
    revEn: "The end is in sight, yet you keep postponing the final piece. Before starting anything new, tie one loose knot. Completion isn't perfection — it's the fact that you finished."
  }
];

/* ---------------------------------------------------------
   Minimal line art — viewBox 0 0 200 200, uses currentColor
   --------------------------------------------------------- */
window.TAROT_ART = {
  0: `<circle cx="132" cy="56" r="18" stroke-width="2"/><path d="M132 24v-10M132 88v10M100 56H90M164 56h10M110 34l-7-7M154 78l7 7M154 34l7-7M110 78l-7 7" stroke-width="2"/><path d="M18 172l40-52 26 34 28-44 42 62" stroke-width="2"/><path d="M76 172c10-18 32-18 44 0" stroke-width="2" stroke-dasharray="2 5"/><path d="M60 44l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="currentColor" stroke="none"/>`,

  1: `<path d="M100 52C86 24 56 24 56 52s30 28 44 0 44-28 44 0-30 28-44 0z" stroke-width="2"/><path d="M100 84v64" stroke-width="2"/><path d="M100 70l5 10 10 5-10 5-5 10-5-10-10-5 10-5z" stroke-width="1.6"/><path d="M30 168h140M44 168v14M156 168v14" stroke-width="2"/><circle cx="58" cy="155" r="8" stroke-width="2"/><path d="M78 161l8-14 8 14z" stroke-width="2"/><rect x="106" y="147" width="14" height="14" stroke-width="2"/><path d="M142 144l8 10-8 10-8-10z" stroke-width="2"/>`,

  2: `<rect x="38" y="58" width="18" height="122" stroke-width="2"/><rect x="144" y="58" width="18" height="122" stroke-width="2"/><path d="M32 58h30M32 180h30M138 58h30M138 180h30" stroke-width="2"/><path d="M112 48A34 34 0 1 0 112 112 26 26 0 1 1 112 48Z" stroke-width="1.8"/><path d="M66 96c22 14 46 14 68 0" stroke-width="1.4" stroke-dasharray="3 5"/><circle cx="100" cy="136" r="2.4" fill="currentColor" stroke="none"/><circle cx="86" cy="150" r="2.4" fill="currentColor" stroke="none"/><circle cx="114" cy="150" r="2.4" fill="currentColor" stroke="none"/>`,

  3: `<path d="M68 80L78 44L100 66L122 44L132 80Z" stroke-width="2"/><path d="M68 90h64" stroke-width="2"/><circle cx="100" cy="36" r="3" fill="currentColor" stroke="none"/><path d="M56 178c8-34 8-58 0-86M144 178c-8-34-8-58 0-86" stroke-width="2"/><path d="M56 150l-10-7M54 128l-10-7M53 106l-10-7M144 150l10-7M146 128l10-7M147 106l10-7" stroke-width="1.8"/><circle cx="100" cy="126" r="20" stroke-width="2"/><path d="M100 146v28M89 160h22" stroke-width="2"/>`,

  4: `<path d="M38 174h124M52 174v-38h96v38M68 136V98h64v38M82 98V64h36v38" stroke-width="2"/><circle cx="100" cy="44" r="12" stroke-width="2"/><path d="M100 22v-6M116 28l5-5M84 28l-5-5" stroke-width="1.8"/><path d="M46 150c-12-8-10-26 4-28 12-2 16 12 7 19-7 5-14-2-9-9M154 150c12-8 10-26-4-28-12-2-16 12-7 19 7 5 14-2 9-9" stroke-width="1.8"/>`,

  5: `<path d="M100 34v138M80 60h40M84 84h32M88 108h24" stroke-width="2"/><circle cx="52" cy="166" r="11" stroke-width="2"/><path d="M59 159l44-32M104 127l9 10M111 117l9 10" stroke-width="2"/><circle cx="148" cy="166" r="11" stroke-width="2"/><path d="M141 159l-44-32M96 127l-9 10M89 117l-9 10" stroke-width="2"/><path d="M58 42c10-20 74-20 84 0" stroke-width="1.4" stroke-dasharray="3 5"/>`,

  6: `<circle cx="78" cy="104" r="42" stroke-width="2"/><circle cx="122" cy="104" r="42" stroke-width="2"/><circle cx="100" cy="40" r="12" stroke-width="2"/><path d="M100 16v-6M84 24l-5-5M116 24l5-5M64 40H56M144 40h-8" stroke-width="1.8"/><path d="M30 104h140M170 104l-12-6M170 104l-12 6" stroke-width="2"/><circle cx="78" cy="104" r="3" fill="currentColor" stroke="none"/><circle cx="122" cy="104" r="3" fill="currentColor" stroke="none"/>`,

  7: `<path d="M58 58h84v40H58z" stroke-width="2"/><path d="M58 98c7 9 14 9 21 0s14-9 21 0 14 9 21 0 14-9 21 0" stroke-width="1.8"/><circle cx="79" cy="78" r="2.4" fill="currentColor" stroke="none"/><circle cx="100" cy="72" r="2.4" fill="currentColor" stroke="none"/><circle cx="121" cy="78" r="2.4" fill="currentColor" stroke="none"/><path d="M70 122h60v32H70z" stroke-width="2"/><path d="M70 122l-12 14M130 122l12 14" stroke-width="2"/><circle cx="60" cy="158" r="14" stroke-width="2"/><circle cx="140" cy="158" r="14" stroke-width="2"/><circle cx="60" cy="158" r="3" fill="currentColor" stroke="none"/><circle cx="140" cy="158" r="3" fill="currentColor" stroke="none"/><path d="M26 182h148" stroke-width="2"/>`,

  8: `<path d="M100 46C92 28 70 28 70 46s22 18 30 0 30-18 30 0-22 18-30 0z" stroke-width="2"/><circle cx="100" cy="132" r="46" stroke-width="2"/><circle cx="100" cy="132" r="34" stroke-width="3" stroke-dasharray="1 7"/><circle cx="86" cy="126" r="3" fill="currentColor" stroke="none"/><circle cx="114" cy="126" r="3" fill="currentColor" stroke="none"/><path d="M93 143h14l-7 8z" stroke-width="1.8"/><path d="M100 151v5M90 159c6 6 14 6 20 0" stroke-width="1.8"/>`,

  9: `<path d="M22 178l40-44 24 26 30-44 62 62" stroke-width="2"/><path d="M128 40v136" stroke-width="2"/><path d="M128 62c-12-8-18 4-8 10" stroke-width="1.8"/><path d="M102 56L126 82L102 108L78 82Z" stroke-width="2"/><path d="M102 70l5 8 8 4-8 4-5 8-5-8-8-4 8-4z" stroke-width="1.6"/><path d="M46 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="currentColor" stroke="none"/>`,

  10: `<circle cx="100" cy="102" r="56" stroke-width="2"/><circle cx="100" cy="102" r="42" stroke-width="1.6"/><circle cx="100" cy="102" r="10" stroke-width="2"/><path d="M100 46v112M44 102h112M60 62l80 80M140 62l-80 80" stroke-width="1.6"/><path d="M100 34v-8M162 102h8M100 170v8M38 102h-8" stroke-width="2"/><circle cx="38" cy="36" r="4" stroke-width="1.6"/><circle cx="162" cy="166" r="4" stroke-width="1.6"/><path d="M162 32l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor" stroke="none"/>`,

  11: `<circle cx="100" cy="40" r="6" stroke-width="2"/><path d="M100 46v130M78 176h44M100 56l-4 8h8z" stroke-width="2"/><path d="M42 68h116" stroke-width="2"/><path d="M42 68L24 98M42 68l18 30M158 68l-18 30M158 68l18 30" stroke-width="1.6"/><path d="M24 98h36c0 12-9 18-18 18s-18-6-18-18zM140 98h36c0 12-9 18-18 18s-18-6-18-18z" stroke-width="2"/>`,

  12: `<path d="M28 42h144M100 42v24" stroke-width="2"/><path d="M100 66L80 98M100 66l20 32M80 98h40" stroke-width="2"/><path d="M72 114h56" stroke-width="2"/><path d="M100 98v26" stroke-width="2"/><circle cx="100" cy="140" r="13" stroke-width="2"/><path d="M100 116v4M76 140h-8M132 140h-8M84 124l-6-6M122 124l6-6M84 156l-6 6M122 156l6 6" stroke-width="1.6"/>`,

  13: `<path d="M26 150h148" stroke-width="2"/><path d="M62 150a38 38 0 0 1 76 0" stroke-width="2"/><path d="M100 104V90M70 114l-8-9M130 114l8-9M56 132H44M144 132h12" stroke-width="1.8"/><path d="M40 150V80h16v70M144 150V80h16v70" stroke-width="2"/><path d="M36 80h24M140 80h24" stroke-width="2"/><path d="M100 38l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="currentColor" stroke="none"/>`,

  14: `<circle cx="100" cy="46" r="14" stroke-width="2"/><path d="M100 36l9 15H91z" stroke-width="1.6"/><path d="M46 112h40c0 16-10 26-20 26s-20-10-20-26z" stroke-width="2"/><path d="M66 138v24M54 162h24" stroke-width="2"/><path d="M114 112h40c0 16-10 26-20 26s-20-10-20-26z" stroke-width="2"/><path d="M134 138v24M122 162h24" stroke-width="2"/><path d="M78 106c8-30 36-30 44 0" stroke-width="1.6" stroke-dasharray="2 5"/><circle cx="100" cy="78" r="2.4" fill="currentColor" stroke="none"/>`,

  15: `<circle cx="100" cy="96" r="46" stroke-width="2"/><path d="M100 136L76 64L138 108H62L124 64Z" stroke-width="1.8"/><path d="M56 58c-10-16 0-30 14-26M144 58c10-16 0-30-14-26" stroke-width="2"/><path d="M70 150c0 14-14 14-14 0s14-14 14 0M130 150c0 14 14 14 14 0s-14-14-14 0" stroke-width="1.8"/><path d="M70 150v14M130 150v14" stroke-width="1.8"/>`,

  16: `<path d="M74 176V86h52v90z" stroke-width="2"/><path d="M68 86V66h12v10h12V66h12v10h12V66h12v20" stroke-width="2"/><path d="M100 96l-8 18 14 10-10 16 10 16" stroke-width="2"/><path d="M160 26l-34 44h22l-22 44" stroke-width="2.4"/><path d="M38 66l4-14 8 8 8-12 8 12 8-8 4 14z" stroke-width="2"/><circle cx="48" cy="102" r="2.4" fill="currentColor" stroke="none"/><circle cx="144" cy="126" r="2.4" fill="currentColor" stroke="none"/><path d="M26 176h148" stroke-width="2"/>`,

  17: `<rect x="62" y="50" width="76" height="76" stroke-width="2"/><rect x="62" y="50" width="76" height="76" transform="rotate(45 100 88)" stroke-width="2"/><circle cx="100" cy="88" r="12" stroke-width="1.8"/><path d="M40 36l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM160 46l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM46 132l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM154 130l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="currentColor" stroke="none"/><path d="M24 170c12-10 24 10 38 0s26 10 38 0 26 10 38 0 26 10 38 0M24 186c12-10 24 10 38 0s26 10 38 0 26 10 38 0 26 10 38 0" stroke-width="1.8"/>`,

  18: `<path d="M114 44A34 34 0 1 0 114 112 26 26 0 1 1 114 44Z" stroke-width="2"/><path d="M34 122V76h18v46M148 122V76h18v46" stroke-width="2"/><path d="M30 76h26M144 76h26" stroke-width="2"/><path d="M102 182c-26-20 26-34 0-60" stroke-width="2"/><path d="M24 182h152" stroke-width="2"/><circle cx="66" cy="128" r="2.4" fill="currentColor" stroke="none"/><circle cx="124" cy="142" r="2.4" fill="currentColor" stroke="none"/><circle cx="82" cy="154" r="2.4" fill="currentColor" stroke="none"/>`,

  19: `<circle cx="100" cy="94" r="36" stroke-width="2"/><g stroke-width="2"><path d="M100 42V28M100 146v14M48 94H34M152 94h14M63 57L53 47M137 57l10-10M137 131l10 10M63 131l-10 10M82 46l-4-13M118 46l4-13M82 142l-4 13M118 142l4 13"/></g><circle cx="100" cy="94" r="24" stroke-width="1.4" stroke-dasharray="2 6"/><path d="M24 176h152" stroke-width="2"/>`,

  20: `<path d="M42 70a20 20 0 0 1 24-22 22 22 0 0 1 40-10 20 20 0 0 1 40 12 18 18 0 0 1 12 20" stroke-width="2"/><path d="M78 94h44l-8-24H86z" stroke-width="2"/><path d="M100 94v34M90 128h20" stroke-width="2"/><path d="M62 56l-10-10M100 46V32M140 56l10-10" stroke-width="1.8"/><circle cx="66" cy="172" r="10" stroke-width="2"/><circle cx="100" cy="162" r="10" stroke-width="2"/><circle cx="134" cy="172" r="10" stroke-width="2"/><path d="M54 150l8-8M146 150l-8-8" stroke-width="1.8"/>`,

  21: `<ellipse cx="100" cy="102" rx="46" ry="64" stroke-width="2"/><path d="M100 62l9 40-9 40-9-40z" stroke-width="1.8"/><circle cx="100" cy="102" r="8" stroke-width="1.6"/><path d="M58 58l10 10M142 58l-10 10M58 146l10-10M142 146l-10-10M50 86l12 6M150 86l-12 6M50 118l12-6M150 118l-12-6" stroke-width="1.6"/><circle cx="42" cy="42" r="7" stroke-width="1.8"/><circle cx="158" cy="42" r="7" stroke-width="1.8"/><circle cx="42" cy="162" r="7" stroke-width="1.8"/><circle cx="158" cy="162" r="7" stroke-width="1.8"/><circle cx="42" cy="42" r="2" fill="currentColor" stroke="none"/><circle cx="158" cy="42" r="2" fill="currentColor" stroke="none"/><circle cx="42" cy="162" r="2" fill="currentColor" stroke="none"/><circle cx="158" cy="162" r="2" fill="currentColor" stroke="none"/>`
};

window.tarotArtSvg = function (id, color) {
  var raw = window.TAROT_ART[id] || "";
  var c = color || "currentColor";
  return '<svg viewBox="0 0 200 200" role="img" aria-hidden="true" focusable="false" fill="none" stroke="' + c + '" stroke-linecap="round" stroke-linejoin="round" style="color:' + c + '">' + raw + "</svg>";
};
