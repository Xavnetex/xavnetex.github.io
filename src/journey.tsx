const fire = [
  [
    "Software development is more than a way to make a living.",
    "I love solving problems, building working systems from nothing, and learning something new every day.",
    "I know the road ahead will not always be easy. There will be failures, difficult times, and uncertainty.",
    "Even if I am left with nothing, I will keep pursuing the profession I love.",
    "I chose this path not only for what it might give me, but because I genuinely love what I do.",
    "Circumstances may change. My determination will not.",
  ],
  [
    "Yazılım benim için yalnızca para kazanmanın bir yolu değil.",
    "Bir problemi çözmenin, hiçbir şeyden çalışan bir sistem oluşturmanın ve her gün yeni bir şey öğrenmenin verdiği mutluluğu seviyorum.",
    "Bu yolun her zaman kolay olmayacağını biliyorum. Başarısızlıklar, zor zamanlar ve imkânsızlıklarla karşılaşabilirim.",
    "Aç da kalsam, parasız da kalsam, sevdiğim bu mesleği yapmaktan vazgeçmeyeceğim.",
    "Çünkü ben bu mesleği yalnızca bana kazandıracakları için değil, yaptığım işi gerçekten sevdiğim için seçtim.",
    "Şartlar değişebilir. Kararlılığım değişmez.",
  ],
];
export function Passion({ tr }: { tr: boolean }) {
  return (
    <section id="passion">
      <div className="container forge">
        <figure>
          <img
            width="400"
            height="500"
            loading="lazy"
            src="/blade.svg"
            alt=""
          />
          <figcaption>
            {tr ? "Kırılmaz Kılıç" : "The Unbreakable Blade"}
          </figcaption>
        </figure>
        <div>
          <div className="eyebrow">
            04 / {tr ? "Tutkuyla şekillendim" : "Forged by passion"}
          </div>
          <h2>
            {tr ? "İçimdeki ateş" : "The fire within"}
            <em>.</em>
          </h2>
          {fire[+tr].map((line) => (
            <p key={line}>{line}</p>
          ))}
          <strong>
            {tr
              ? "Tutkuyla şekillendim. Dayanmak için inşa edildim."
              : "Forged by passion. Built to endure."}
          </strong>
        </div>
      </div>
    </section>
  );
}
