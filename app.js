const questions = [
  [
    "Jak w Kolumbii zamówisz małą czarną kawę?",
    ["Un ajiaco", "Un tinto", "Una arepa"],
    1
  ],
  [
    "Jaką część flagi zajmuje żółty pas?",
    ["Jedną czwartą", "Jedną trzecią", "Połowę"],
    2
  ],
  [
    "Kto napisał „Sto lat samotności”?",
    ["Gabriel García Márquez", "Simón Bolívar", "Jorge Isaacs"],
    0
  ],
  [
    "Dlaczego Bogotá jest chłodniejsza od Cartageny?",
    [
      "Leży dalej od równika",
      "Leży wysoko w Andach",
      "Leży nad Pacyfikiem"
    ],
    1
  ],
  [
    "W którym mieście odbywa się opisany w przewodniku karaibski karnawał?",
    ["Medellín", "Bogotá", "Barranquilla"],
    2
  ]
];

const game = document.querySelector("#game");

let current = 0;
let score = 0;

function element(tag, label) {
  const node = document.createElement(tag);
  node.textContent = label;
  return node;
}

function render(focus = false) {
  game.replaceChildren();

  // Po ostatnim pytaniu pokaż wynik i przycisk ponownej gry.
  if (current === questions.length) {
    const title = element(
      "h3",
      "Twój wynik: " + score + " z " + questions.length
    );

    const restart = element("button", "Spróbuj ponownie");

    restart.onclick = () => {
      current = 0;
      score = 0;
      render(true);
    };

    game.append(title, restart);
    restart.focus();
    return;
  }

  const [prompt, options, correct] = questions[current];

  const title = element("h3", prompt);
  title.tabIndex = -1;

  const answers = element("div", "");
  answers.className = "answers";

  game.append(
    element("small", "Pytanie " + (current + 1) + " z " + questions.length),
    title,
    answers
  );

  if (focus) {
    title.focus();
  }

  // Utwórz osobny przycisk dla każdej odpowiedzi.
  options.forEach((option, index) => {
    const choice = element("button", option);

    choice.onclick = () => {
      const success = index === correct;

      if (success) {
        score++;
      }

      // Zablokuj ponowne odpowiadanie na to samo pytanie.
      for (const button of answers.children) {
        button.disabled = true;
      }

      answers.children[correct].classList.add("right");

      if (!success) {
        choice.classList.add("wrong");
      }

      const feedback = element(
        "p",
        success ? "Dobrze!" : "Poprawna odpowiedź: " + options[correct] + "."
      );

      const next = element(
        "button",
        current + 1 === questions.length ? "Zobacz wynik" : "Następne pytanie"
      );

      next.onclick = () => {
        current++;
        render(true);
      };

      game.append(feedback, next);
      next.focus();
    };

    answers.append(choice);
  });
}

// Wyświetl pierwsze pytanie po wczytaniu strony.
render();