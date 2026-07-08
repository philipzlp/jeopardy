// ============================================================
// TRIVIA JEOPARDY — EXAMPLE QUESTIONS
// This file only supplies the starting example board.
// To customize the game, open it in a browser and use the
// "Edit Questions" button (or "Load Questions File") on the
// setup screen — no code editing required.
//
// Format:
//   - Each category has a "name" and a list of "clues"
//   - Each clue has: value, clue (the question), answer
//   - finalJeopardy is one last round at the end of the game
// ============================================================

const GAME_BOARD = {
  categories: [
    {
      name: "World Capitals",
      clues: [
        { value: 100, clue: "This city is the capital of France.", answer: "What is Paris?" },
        { value: 200, clue: "This city is the capital of Japan.", answer: "What is Tokyo?" },
        { value: 300, clue: "This is the capital of Australia (it's not Sydney).", answer: "What is Canberra?" },
        { value: 400, clue: "This city is the capital of Canada.", answer: "What is Ottawa?" },
      ]
    },
    {
      name: "Science",
      clues: [
        { value: 100, clue: "This is the chemical symbol for water.", answer: "What is H2O?" },
        { value: 200, clue: "This planet is known as the Red Planet.", answer: "What is Mars?" },
        { value: 300, clue: "This force pulls objects toward the center of the Earth.", answer: "What is gravity?" },
        { value: 400, clue: "This structure is known as the powerhouse of the cell.", answer: "What is the mitochondria?" },
      ]
    },
    {
      name: "Movies",
      clues: [
        { value: 100, clue: "This 1997 film starring Leonardo DiCaprio and Kate Winslet is about a doomed ocean liner.", answer: "What is Titanic?" },
        { value: 200, clue: "This young wizard attends Hogwarts School of Witchcraft and Wizardry.", answer: "Who is Harry Potter?" },
        { value: 300, clue: "This Pixar film follows a rat who dreams of becoming a chef in Paris.", answer: "What is Ratatouille?" },
        { value: 400, clue: "Directed by Christopher Nolan, this 2010 film asks whether the characters are dreaming.", answer: "What is Inception?" },
      ]
    },
    {
      name: "History",
      clues: [
        { value: 100, clue: "This founding document begins, 'We hold these truths to be self-evident.'", answer: "What is the Declaration of Independence?" },
        { value: 200, clue: "This wall dividing East and West Berlin fell in 1989.", answer: "What is the Berlin Wall?" },
        { value: 300, clue: "This ancient wonder was a giant statue that once stood in a harbor on the island of Rhodes.", answer: "What is the Colossus of Rhodes?" },
        { value: 400, clue: "This U.S. president served four terms in office before term limits were introduced.", answer: "Who is Franklin D. Roosevelt?" },
      ]
    },
    {
      name: "Sports",
      clues: [
        { value: 100, clue: "This sport is played annually at Wimbledon.", answer: "What is tennis?" },
        { value: 200, clue: "This country has won the most FIFA World Cup titles.", answer: "What is Brazil?" },
        { value: 300, clue: "This is the number of players per team on the court in basketball.", answer: "What is five?" },
        { value: 400, clue: "Known as 'The Greatest,' this boxer's real name was Cassius Clay.", answer: "Who is Muhammad Ali?" },
      ]
    },
    {
      name: "Music",
      clues: [
        { value: 100, clue: "This artist released the best-selling album of all time, 'Thriller.'", answer: "Who is Michael Jackson?" },
        { value: 200, clue: "This musical instrument has 88 keys.", answer: "What is the piano?" },
        { value: 300, clue: "This British band sang 'Hey Jude' and 'Let It Be.'", answer: "Who are the Beatles?" },
        { value: 400, clue: "This composer wrote his Ninth Symphony while almost completely deaf.", answer: "Who is Beethoven?" },
      ]
    }
  ],
  finalJeopardy: {
    category: "World Landmarks",
    clue: "Completed in 1889 for a World's Fair, this iron lattice tower stands in Paris.",
    answer: "What is the Eiffel Tower?"
  }
};
