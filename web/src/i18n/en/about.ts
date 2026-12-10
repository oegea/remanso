/** Health notice (plus emergency). It closes the introduction; always visible in Settings. */
export const HEALTH_NOTICE = [
  'Remanso is a personal notebook for notes, goals and habits. It is not a health service: it does not diagnose or treat anything, and it does not replace a health professional.',
  'The techniques come from self-help research; their effects tend to be modest and vary from person to person. If what you want to change affects your health, or worries you, a GP or mental-health professional can support you better than this app.',
  'If you are in danger, call your local emergency number (112 in Europe, 999 in the UK, 911 in the US and Canada) or someone you trust. In the UK and Ireland, Samaritans: 116 123. In the US and Canada: 988. Elsewhere: findahelpline.com.',
];

export const PRIVACY_NOTICE = 'Remanso keeps everything on this device, encrypted with your password. There is no server and no account, and nothing is sent anywhere. If you clear your browser data or lose the device without a backup, it is gone. If you forget the password, it cannot be recovered.';

/**
 * Steps of the opening introduction. It is a letter from the author, in the first person.
 * Nothing here is invented about the author.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Hello',
    body: [
      'This is Remanso. Before you write anything, I’d like to tell you why it exists and what it hopes to do. It’s just a few steps; you can skip them, but I think they’re worth reading once.',
      'Remanso is a notebook for writing, for sorting out what you want and for looking at your urges calmly. It isn’t here to tell you what to do with your life. It’s here so that you can decide, with a little more clarity and a little less noise.',
    ],
  },
  {
    title: 'Born of shared knowledge',
    body: [
      'This app exists because many people devoted their lives to studying, rigorously, how we change: how habits form, what happens when we put things off, what helps in the face of an urge and what doesn’t. And it exists because the scientific community published that knowledge to the world instead of keeping it to themselves.',
      'Remanso simply gathers it up and puts it within your reach. Each technique cites the studies it comes from and says honestly how much confidence it deserves. Where the evidence is weak, it says so. Where there is none, it doesn’t make things up.',
    ],
  },
  {
    title: 'Nothing to sell you',
    body: [
      'Almost everything we use every day is made to hold on to our attention, to sell us something or to make us come back. Even looking after ourselves has become a product: metrics, streaks and a pressure to perform that never lets up.',
      'Remanso doesn’t play that game. There’s nothing to buy, nobody who wants to hook you on your own self-help, no streak to break, nobody measuring you. Changing a habit makes sense when it comes from your health and your own conviction, not from someone telling you what you ought to do. Your actions are your own, and so is your attention.',
    ],
  },
  {
    title: 'A gift',
    body: [
      'That’s why Remanso is offered as a gift to the world: free, at no cost and with no strings attached. I made it convinced that sharing generously is one of the most valuable things we can do for one another, and that collaboration and caring for each other move people more than anything else.',
      'If Remanso helps you, the best thing you can do with it is pass it on: give it to someone you think it might help. That’s how it should reach people, from hand to hand.',
    ],
  },
  {
    title: 'Yours, and yours alone',
    body: [
      'Remanso has no telemetry. It doesn’t keep or send your data to any server: everything lives on your device, encrypted with your password, and nobody else can read it. Not even the person who wrote it.',
      'That has a consequence you should know about: if you lose the device, if your browser data is cleared or if you forget the password, what you’ve written is lost and nobody can recover it. That’s why it’s very important to download backups regularly and keep them somewhere safe. Remanso puts a safe, private space for reflection ahead of convenience.',
    ],
  },
  {
    title: 'Open source',
    body: [
      'Remanso’s code is open, under the AGPL-3.0 licence, the current version of the GNU Affero General Public License. You can read it, change it and redistribute it, and any version that someone offers to other people will have to stay just as free.',
      'That way, nobody can close what was given openly. The code is at github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Who’s behind it',
    body: [
      'The idea and the development are by Oriol Egea. But Remanso wouldn’t exist if many other people hadn’t studied human behaviour with scientific rigour and published what they learnt; their work is cited in Settings, under “Techniques and their evidence”. The credit is, above all, theirs.',
      'If Remanso has helped you, or you want to get in touch with me for any reason, feel free to write to me at imoriol@duck.com. You can find out more about me at www.oriol.im.',
    ],
  },
];
