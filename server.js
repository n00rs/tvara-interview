const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const PORT = process.env.PORT || 3000;

const app = express();
// parse json
app.use(express.json());
const ai = new GoogleGenAI({});
require("dotenv").config(); // Load environment variables

const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

app.post("/api/ask-gemini", async (req, res, next) => {
  try {
    const { strPrompt } = req.body;
    const strResult = await main(strPrompt);
    res.json({ body: strResult });
  } catch (error) {
    next(error);
  }
});

// create
app.post("/api/create", async (req, res, next) => {
  try {
    const {strName,objField1,intField2,blnField3} = req.body;
    const { data, error } = await supabase
    .from('Interview_Tests')
    .insert([
      {
        name: strName,
        field_1: objField1,
        field_2: intField2,
        field_3: blnField3
      }
    ]);

  } catch (error) {
    next(error);
  }
});

// handle error
app.use((req, res, next, err) => {
  if (err) res.statusCode(400).json(err.message);
});

app.listen(PORT, () => console.log(`server is running at ${PORT}`));

async function main(strPrompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: strPrompt,
  });
  console.log(response.text);
  return response.text;
}
