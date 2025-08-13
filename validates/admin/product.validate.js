module.exports.createPost = (req, res, next) => {
  const redirectUrl = req.query.redirect;

  if(!req.body.title) {
    req.flash("error", "Vui long nhap tieu de!");

    return res.redirect(redirectUrl)
  }
  next();
}