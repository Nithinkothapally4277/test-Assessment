import Question from '../models/Question.js';
import Exam from '../models/Exam.js';

const getExamDurationMs = () => {
  const minutes = parseInt(process.env.EXAM_DURATION_MINUTES || '30', 10);
  return minutes * 60 * 1000;
};

export const startExam = async (req, res, next) => {
  try {
    const count = await Question.estimatedDocumentCount();
    if (count === 0) {
      return res.status(400).json({ message: 'No questions available. Seed the database first.' });
    }
    const sampleSize = Math.min(10, count);
    const questions = await Question.aggregate([{ $sample: { size: sampleSize } }]);
    const now = new Date();
    const exam = await Exam.create({
      userId: req.user.id,
      questionIds: questions.map(q => q._id),
      startedAt: now,
      answers: []
    });
    // Hide correct answers from client
    const safeQuestions = questions.map(q => ({
      _id: q._id,
      questionText: q.questionText,
      options: q.options
    }));
    res.json({
      examId: exam._id,
      startedAt: now,
      durationMs: getExamDurationMs(),
      questions: safeQuestions
    });
  } catch (err) {
    next(err);
  }
};

export const submitExam = async (req, res, next) => {
  try {
    const { examId, answers } = req.body; // [{questionId, selectedOption}]
    if (!examId || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'examId and answers are required' });
    }
    const exam = await Exam.findById(examId);
    if (!exam || String(exam.userId) !== String(req.user.id)) {
      return res.status(404).json({ message: 'Exam not found' });
    }
    if (exam.status === 'submitted') {
      return res.json({ score: exam.score, submittedAt: exam.submittedAt, examId: exam._id });
    }
    const now = new Date();
    const durationMs = getExamDurationMs();
    const timeElapsed = now.getTime() - exam.startedAt.getTime();
    if (timeElapsed > durationMs) {
      // Auto-submit behavior: still accept but mark as submitted
      // (Alternatively, could clamp answers or return 408)
    }
    // Fetch only the exam's questions
    const questions = await Question.find({ _id: { $in: exam.questionIds } });
    const questionMap = new Map(questions.map(q => [String(q._id), q]));
    let score = 0;
    for (const ans of answers) {
      const q = questionMap.get(String(ans.questionId));
      if (!q) continue;
      if (typeof ans.selectedOption === 'number' && ans.selectedOption === q.correctAnswer) {
        score += 1;
      }
    }
    exam.answers = answers;
    exam.score = score;
    exam.submittedAt = now;
    exam.status = 'submitted';
    await exam.save();
    res.json({ examId: exam._id, score, total: exam.questionIds.length, submittedAt: now });
  } catch (err) {
    next(err);
  }
};

export const getResult = async (req, res, next) => {
  try {
    const { id } = req.params;
    const exam = await Exam.findById(id).populate('userId', 'username email');
    if (!exam || String(exam.userId._id) !== String(req.user.id)) {
      return res.status(404).json({ message: 'Result not found' });
    }
    res.json({
      examId: exam._id,
      user: exam.userId,
      score: exam.score,
      total: exam.questionIds.length,
      startedAt: exam.startedAt,
      submittedAt: exam.submittedAt
    });
  } catch (err) {
    next(err);
  }
};
