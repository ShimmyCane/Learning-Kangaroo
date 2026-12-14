// Supabase connection for the browser (the shared Family project, same as Felix Maze and Adventure).
// The publishable key is meant to be public; lkg_reviews only opens to the signed-in family account (RLS).
window.APP_CONFIG = {
  app: "learning-kangaroo",
  prefix: "lkg",
  table: "lkg_reviews",
  url: "https://twvqvutrcobedvuhnzxq.supabase.co",
  key: "sb_publishable_eqUo8HEdEB1hMQM4CpSVqA_9i6b0qCo",
  timeoutMs: 8000,
  links: [["index.html", "🏠 Home"], ["pack.html", "🖨️ Print in bulk"], ["past/answers.html", "✅ Answers and results"], ["library/index.html?level=archive", "🗄️ Archive: earlier worksheets"], ["past/answers.html?level=archive", "🗄️ Archive: answers and results"], ["templates/format.html", "🧩 How to add questions"], ["library/roman.html", "🏛️ Roman numerals (presenting)"], ["past/notebook.html", "📓 Teaching notebook"], ["past/scrapbook.html", "📔 Family scrapbook"], ["review/plan.html", "🗓️ Planning guide"], ["research/pages/approach.html", "🧭 How we learn maths"], ["past/chest.html", "🧰 Skill chest"], ["../index.html", "🌀 Felix Maze"]]
};
