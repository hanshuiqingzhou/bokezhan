const articles = {
  'post-1': { category: '生活 · 一点日常', title: '周末的早晨，和一杯慢慢变凉的咖啡', date: '2026年11月28日', body: '没有闹钟的星期六，阳光从窗台爬进来。我决定不赶时间，先把今天过得松一点。\n\n烧水的时候，楼下的面包店刚刚开门。咖啡豆磨得有些粗，第一口也并不惊艳，但窗边那束光落在杯沿上，一切都显得刚刚好。\n\n后来我读了几页书，给植物浇水，听完一张很久没打开的唱片。咖啡凉了也没关系——这个早晨没有什么必须完成的事，光是这样待着，就已经很好。' },
  'post-2': { category: '阅读 · 书与想法', title: '读完《山茶文具店》：替别人写信，也是在安放自己', date: '2026年11月16日', body: '有些话不容易亲口说出，于是我们把心意交给纸张和笔尖，等它慢慢抵达。\n\n《山茶文具店》里，代笔人替委托者写下那些迟疑、歉意与感谢。每一封信都不是漂亮辞藻的堆叠，而是认真地理解一个人，再替他找到恰好的语气。\n\n合上书的时候，我想起自己很久没有手写一封信了。也许下一次，不妨重新拿起笔，把那些平时来不及说的话，好好写下来。' },
  'post-3': { category: '随想 · 慢慢思考', title: '关于慢一点这件事，我最近有了新的答案', date: '2026年11月03日', body: '慢不是停下来，而是终于听见自己正在往哪里走。最近，我试着把步子放轻一些。\n\n以前总觉得日程排满才算认真生活，后来才发现，留白不是浪费。它让一段散步不必变成步数目标，让一顿饭不需要配着屏幕吃完，也让偶然的灵感有地方落脚。\n\n慢一点，不是要把每件事都做得更好，而是有时可以只做一件事，并且真的在场。' },
  'post-4': { category: '生活 · 居家片刻', title: '把房间收拾好，心情好像也跟着明亮起来', date: '2026年10月21日', body: '整理书桌时翻出一张很久以前的便签。上面写着一个小小的计划，还有一句“别忘了好好吃饭”。原来那些小小的期待，我一直都还记得。\n\n我把不再需要的纸张收进回收袋，把常读的书放回手边，给桌角的绿植转了个方向。房间没有焕然一新，只是重新有了呼吸的空间。\n\n生活有时就是这样，先从腾出一点位置开始。' }
};
const dialog = document.querySelector('.post-dialog');
document.querySelectorAll('.article-card h3 a, .article-card .read-link, .card-cover').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const post = articles[link.getAttribute('href').slice(1)];
    if (!post) return;
    document.querySelector('#dialog-category').textContent = post.category;
    document.querySelector('#dialog-title').textContent = post.title;
    document.querySelector('#dialog-date').textContent = post.date;
    document.querySelector('#dialog-body').textContent = post.body;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelectorAll('.filter-chip').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('selected'));
    button.classList.add('selected');
    let visible = 0;
    document.querySelectorAll('.article-card').forEach(card => {
      const show = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !show;
      if (show) visible++;
    });
    document.querySelector('.empty-state').hidden = visible > 0;
  });
});
document.querySelector('.theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('blog-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
if (localStorage.getItem('blog-theme') === 'dark') document.body.classList.add('dark');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));
document.querySelector('#year').textContent = new Date().getFullYear();
