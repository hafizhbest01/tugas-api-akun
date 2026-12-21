// response/response.js
// Format respon JSON yang SERAGAM untuk seluruh API.
// Parameter pertama adalah `res` supaya fungsi ini bisa mengirim respon.

const suksesResponse = (res, status, message, data = null) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

const errorResponse = (res, status, message, data = null) => {
  return res.status(status).json({
    success: false,
    message,
    data,
  });
};

module.exports = { suksesResponse, errorResponse };
