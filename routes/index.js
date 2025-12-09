var express = require("express");
var router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/* メインページ */
router.get("/", async function (req, res) {
  const blogs = await prisma.blog.findMany({
    orderBy: { id: "desc" },
  });
  res.render("index", { blogs });
});

/* 新規投稿 */
router.post("/", async function (req, res) {
  await prisma.blog.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      date: new Date(req.body.date),
    },
  });
  res.redirect("/");
});

/* 検索結果表示（POSTのみ） */
router.post("/search", async function (req, res) {
  const keyword = req.body.keyword;

  const results = await prisma.blog.findMany({
    where: {
      OR: [
        { title: { contains: keyword } },
        { content: { contains: keyword } },
      ],
    },
  });

  res.render("search", { results, keyword });
});

module.exports = router;
