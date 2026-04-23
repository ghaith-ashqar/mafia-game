export type Lang = 'en' | 'ar';

const translations = {
  en: {
    // App
    'app.title': 'Mafia',
    'app.tagline': 'The Social Deduction Game',

    // Home
    'home.title': 'Mafia',
    'home.subtitle': 'Deceive. Deduce. Survive.',
    'home.create': 'Create Room',
    'home.join': 'Join Room',

    // Create
    'create.title': 'Create a Room',
    'create.yourName': 'Your Name',
    'create.namePlaceholder': 'Enter your name',
    'create.button': 'Create Room',
    'create.creating': 'Creating...',

    // Join
    'join.title': 'Join a Room',
    'join.roomCode': 'Room Code',
    'join.codePlaceholder': 'Enter 6-character code',
    'join.yourName': 'Your Name',
    'join.namePlaceholder': 'Enter your name',
    'join.button': 'Join Room',
    'join.joining': 'Joining...',

    // Nav
    'nav.back': 'Back',

    // Lobby
    'lobby.title': 'Waiting Room',
    'lobby.roomCode': 'Room Code',
    'lobby.copyCode': 'Copy',
    'lobby.copied': 'Copied!',
    'lobby.shareCode': 'Share this code with your friends',
    'lobby.players': 'Players',
    'lobby.hostBadge': 'Host',
    'lobby.youBadge': 'You',
    'lobby.disconnectedBadge': 'Offline',
    'lobby.waitingForHost': 'Waiting for the host to start the game...',
    'lobby.startGame': 'Start Game',
    'lobby.needMorePlayers': 'Need at least 4 players to start',
    'lobby.minPlayersWarning': 'Minimum 4 players required',

    // Roles
    'role.citizen': 'Citizen',
    'role.mafia': 'Mafia',
    'role.doctor': 'Doctor',
    'role.inspector': 'Inspector',
    'role.citizen.desc': 'Work with the town to identify and eliminate the Mafia.',
    'role.mafia.desc': 'Secretly eliminate one player each night. Hide your identity.',
    'role.doctor.desc': 'Choose one player to save from elimination each night.',
    'role.inspector.desc': 'Investigate one player each night to learn if they are Mafia.',

    // Role Reveal
    'roleReveal.title': 'Your Role',
    'roleReveal.yourRole': 'You are a',
    'roleReveal.ready': "I'm Ready",
    'roleReveal.waitingForOthers': 'Waiting for others...',
    'roleReveal.mafiaTeam': 'Your Mafia Team',
    'roleReveal.youAre': 'You',
    'roleReveal.keepSecret': 'Keep your role secret!',
    'roleReveal.citizenAdvice': 'Listen carefully during the day. Find the Mafia.',
    'roleReveal.mafiaAdvice': 'Stay hidden. Eliminate the town at night.',
    'roleReveal.doctorAdvice': 'Save wisely. You can save yourself too.',
    'roleReveal.inspectorAdvice': 'Investigate carefully. Share intel when it counts.',

    // Night Phase
    'night.title': 'Night Falls',
    'night.round': 'Night',
    'night.mafia.instruction': 'Choose a player to eliminate',
    'night.doctor.instruction': 'Choose a player to save',
    'night.inspector.instruction': 'Choose a player to investigate',
    'night.citizen.waiting': 'The night is quiet...',
    'night.citizen.subtitle': 'Wait for morning.',
    'night.submitted': 'Action submitted. Waiting for others...',
    'night.chooseTarget': 'Choose your target',
    'night.confirm': 'Confirm',
    'night.waitingForActions': 'players have acted',
    'night.youAreDead': 'You have been eliminated.',
    'night.spectating': 'You are watching as a spectator.',

    // Inspector Log
    'inspector.yourLog': 'Investigation Log',
    'inspector.isMafia': 'is Mafia',
    'inspector.notMafia': 'is not Mafia',
    'inspector.round': 'Round',
    'inspector.noEntries': 'No investigations yet.',

    // Day Discussion
    'day.title': 'Morning',
    'day.round': 'Day',
    'day.discussion': 'Discussion',
    'day.eliminatedLast': 'was eliminated last night.',
    'day.savedLast': 'No one was eliminated last night. Someone was saved!',
    'day.noKillLast': 'No one was eliminated last night.',
    'day.advanceToVoting': 'Start Voting',
    'day.deadPlayers': 'Eliminated Players',
    'day.alivePlayers': 'Alive Players',
    'day.discuss': 'Discuss and find the Mafia.',

    // Voting
    'voting.title': 'Voting',
    'voting.instruction': 'Vote to eliminate a suspect',
    'voting.vote': 'Vote',
    'voting.voted': 'Voted',
    'voting.yourVote': 'Your vote',
    'voting.votedFor': 'voted',
    'voting.waiting': 'Waiting for votes...',
    'voting.finalizeVote': 'Finalize Vote',
    'voting.votes': 'votes',
    'voting.alreadyVoted': 'You have already voted.',
    'voting.cannotVoteSelf': 'You cannot vote for yourself.',

    // Elimination Result
    'elimination.title': 'Eliminated',
    'elimination.wasEliminated': 'has been eliminated',
    'elimination.role': 'They were a',
    'elimination.tie': 'It was a tie — no one was eliminated.',
    'elimination.noElimination': 'No one was eliminated.',
    'elimination.continue': 'Continue to Night',

    // Win Screen
    'win.title': 'Game Over',
    'win.townWins': 'The Town Wins!',
    'win.mafiaWins': 'The Mafia Wins!',
    'win.townMessage': 'All Mafia members have been eliminated. Justice prevails.',
    'win.mafiaMessage': 'The Mafia has taken control of the town.',
    'win.roles': 'Player Roles',
    'win.playAgain': 'Play Again',
    'win.roundsPlayed': 'Rounds Played',
    'win.playersEliminated': 'Players Eliminated',

    // Elimination Overlay (personal)
    'eliminated.title': 'You Have Been Eliminated',
    'eliminated.subtitle': 'Leave the town.',
    'eliminated.dismiss': 'Continue as Spectator',

    // Player states
    'player.dead': 'Eliminated',
    'player.offline': 'Offline',
    'player.host': 'Host',

    // Errors
    'error.generic': 'Something went wrong. Please try again.',
    'error.roomNotFound': 'Room not found. Check the code and try again.',
    'error.roomFull': 'This room is full.',
    'error.gameInProgress': 'This game has already started.',
    'error.nameTaken': 'That name is already taken.',

    // Connection
    'connection.connecting': 'Connecting...',
    'connection.reconnecting': 'Reconnecting...',
    'connection.disconnected': 'Connection lost',
    'connection.notInRoom': 'You are not in a room.',
    'connection.goHome': 'Go Home',

    // Phase labels
    'phase.lobby': 'Lobby',
    'phase.role-reveal': 'Role Reveal',
    'phase.night': 'Night',
    'phase.day-discussion': 'Day',
    'phase.voting': 'Voting',
    'phase.elimination-result': 'Elimination',
    'phase.win': 'Game Over',
  },

  ar: {
    // App
    'app.title': 'المافيا',
    'app.tagline': 'لعبة الاستنتاج الاجتماعي',

    // Home
    'home.title': 'المافيا',
    'home.subtitle': 'خادع. استنتج. انجُ.',
    'home.create': 'إنشاء غرفة',
    'home.join': 'الانضمام لغرفة',

    // Create
    'create.title': 'إنشاء غرفة',
    'create.yourName': 'اسمك',
    'create.namePlaceholder': 'أدخل اسمك',
    'create.button': 'إنشاء الغرفة',
    'create.creating': 'جارٍ الإنشاء...',

    // Join
    'join.title': 'الانضمام لغرفة',
    'join.roomCode': 'كود الغرفة',
    'join.codePlaceholder': 'أدخل الكود المكون من 6 أحرف',
    'join.yourName': 'اسمك',
    'join.namePlaceholder': 'أدخل اسمك',
    'join.button': 'الانضمام',
    'join.joining': 'جارٍ الانضمام...',

    // Nav
    'nav.back': 'رجوع',

    // Lobby
    'lobby.title': 'غرفة الانتظار',
    'lobby.roomCode': 'كود الغرفة',
    'lobby.copyCode': 'نسخ',
    'lobby.copied': 'تم النسخ!',
    'lobby.shareCode': 'شارك هذا الكود مع أصدقائك',
    'lobby.players': 'اللاعبون',
    'lobby.hostBadge': 'المضيف',
    'lobby.youBadge': 'أنت',
    'lobby.disconnectedBadge': 'غير متصل',
    'lobby.waitingForHost': 'بانتظار المضيف لبدء اللعبة...',
    'lobby.startGame': 'ابدأ اللعبة',
    'lobby.needMorePlayers': 'تحتاج 4 لاعبين على الأقل للبدء',
    'lobby.minPlayersWarning': 'الحد الأدنى 4 لاعبين',

    // Roles
    'role.citizen': 'مواطن صالح',
    'role.mafia': 'مافيا',
    'role.doctor': 'دكتور',
    'role.inspector': 'مفتش',
    'role.citizen.desc': 'تعاون مع أبناء البلدة للكشف عن المافيا والتخلص منها.',
    'role.mafia.desc': 'اقتل لاعبًا واحدًا كل ليلة سرًا. أخفِ هويتك.',
    'role.doctor.desc': 'اختر لاعبًا واحدًا لإنقاذه من الموت كل ليلة.',
    'role.inspector.desc': 'حقق مع لاعب واحد كل ليلة لتعرف إن كان من المافيا.',

    // Role Reveal
    'roleReveal.title': 'دورك',
    'roleReveal.yourRole': 'أنت',
    'roleReveal.ready': 'أنا مستعد',
    'roleReveal.waitingForOthers': 'بانتظار الآخرين...',
    'roleReveal.mafiaTeam': 'فريق المافيا الخاص بك',
    'roleReveal.youAre': 'أنت',
    'roleReveal.keepSecret': 'احتفظ بدورك سرًا!',
    'roleReveal.citizenAdvice': 'استمع جيدًا في النهار. ابحث عن المافيا.',
    'roleReveal.mafiaAdvice': 'ابقَ مخفيًا. اقضِ على البلدة ليلًا.',
    'roleReveal.doctorAdvice': 'أنقذ بحكمة. يمكنك إنقاذ نفسك أيضًا.',
    'roleReveal.inspectorAdvice': 'حقق بعناية. شارك المعلومات عند الحاجة.',

    // Night Phase
    'night.title': 'الليل يحل',
    'night.round': 'ليلة',
    'night.mafia.instruction': 'اختر لاعبًا لاستهدافه',
    'night.doctor.instruction': 'اختر لاعبًا لإنقاذه',
    'night.inspector.instruction': 'اختر لاعبًا للتحقيق معه',
    'night.citizen.waiting': 'الليل هادئ...',
    'night.citizen.subtitle': 'انتظر حتى الصباح.',
    'night.submitted': 'تم إرسال الإجراء. بانتظار الآخرين...',
    'night.chooseTarget': 'اختر هدفك',
    'night.confirm': 'تأكيد',
    'night.waitingForActions': 'لاعبون قاموا بإجراءاتهم',
    'night.youAreDead': 'لقد تم إخراجك.',
    'night.spectating': 'أنت تتابع كمشاهد.',

    // Inspector Log
    'inspector.yourLog': 'سجل التحقيقات',
    'inspector.isMafia': 'من المافيا',
    'inspector.notMafia': 'ليس من المافيا',
    'inspector.round': 'جولة',
    'inspector.noEntries': 'لا توجد تحقيقات حتى الآن.',

    // Day Discussion
    'day.title': 'الصباح',
    'day.round': 'نهار',
    'day.discussion': 'نقاش',
    'day.eliminatedLast': 'تم إخراجه الليلة الماضية.',
    'day.savedLast': 'لم يُخرج أحد الليلة الماضية. تم إنقاذ شخص ما!',
    'day.noKillLast': 'لم يُخرج أحد الليلة الماضية.',
    'day.advanceToVoting': 'ابدأ التصويت',
    'day.deadPlayers': 'المُخرجون',
    'day.alivePlayers': 'اللاعبون الأحياء',
    'day.discuss': 'ناقش وابحث عن المافيا.',

    // Voting
    'voting.title': 'التصويت',
    'voting.instruction': 'صوّت لإخراج مشتبه به',
    'voting.vote': 'تصويت',
    'voting.voted': 'صوّت',
    'voting.yourVote': 'تصويتك',
    'voting.votedFor': 'صوّت لـ',
    'voting.waiting': 'بانتظار الأصوات...',
    'voting.finalizeVote': 'إنهاء التصويت',
    'voting.votes': 'أصوات',
    'voting.alreadyVoted': 'لقد صوّتت بالفعل.',
    'voting.cannotVoteSelf': 'لا يمكنك التصويت لنفسك.',

    // Elimination Result
    'elimination.title': 'الإخراج',
    'elimination.wasEliminated': 'تم إخراجه',
    'elimination.role': 'كان دوره',
    'elimination.tie': 'تعادل — لم يُخرج أحد.',
    'elimination.noElimination': 'لم يُخرج أحد.',
    'elimination.continue': 'المتابعة إلى الليل',

    // Win Screen
    'win.title': 'انتهت اللعبة',
    'win.townWins': 'انتصرت البلدة!',
    'win.mafiaWins': 'انتصرت المافيا!',
    'win.townMessage': 'تم القضاء على جميع أفراد المافيا. العدالة انتصرت.',
    'win.mafiaMessage': 'سيطرت المافيا على البلدة.',
    'win.roles': 'أدوار اللاعبين',
    'win.playAgain': 'العب مرة أخرى',
    'win.roundsPlayed': 'الجولات',
    'win.playersEliminated': 'المُخرجون',

    // Elimination Overlay (personal)
    'eliminated.title': 'تم إخراجك من اللعبة',
    'eliminated.subtitle': 'اخرج من البلدة.',
    'eliminated.dismiss': 'متابعة كمشاهد',

    // Player states
    'player.dead': 'مُخرج',
    'player.offline': 'غير متصل',
    'player.host': 'المضيف',

    // Errors
    'error.generic': 'حدث خطأ ما. حاول مرة أخرى.',
    'error.roomNotFound': 'الغرفة غير موجودة. تحقق من الكود وحاول مجددًا.',
    'error.roomFull': 'الغرفة ممتلئة.',
    'error.gameInProgress': 'اللعبة بدأت بالفعل.',
    'error.nameTaken': 'هذا الاسم مأخوذ بالفعل.',

    // Connection
    'connection.connecting': 'جارٍ الاتصال...',
    'connection.reconnecting': 'جارٍ إعادة الاتصال...',
    'connection.disconnected': 'انقطع الاتصال',
    'connection.notInRoom': 'أنت لست في غرفة.',
    'connection.goHome': 'العودة للرئيسية',

    // Phase labels
    'phase.lobby': 'الانتظار',
    'phase.role-reveal': 'كشف الأدوار',
    'phase.night': 'الليل',
    'phase.day-discussion': 'النهار',
    'phase.voting': 'التصويت',
    'phase.elimination-result': 'الإخراج',
    'phase.win': 'انتهت اللعبة',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function getTranslation(lang: Lang, key: TranslationKey): string {
  return (translations[lang] as Record<string, string>)[key] ?? key;
}

export default translations;
