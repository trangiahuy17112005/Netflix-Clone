const User = require("../models/UserModel");

module.exports.addToLikedMovies = async (req, res) => {
  try {
    const { email, data } = req.body;

    if (!email || !data || !data.id) {
      return res.status(400).json({
        msg: "Email and movie data are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      const createdUser = await User.create({
        email,
        likedMovies: [data],
      });

      return res.status(201).json({
        msg: "Movie added successfully.",
        movies: createdUser.likedMovies,
      });
    }

    const movieAlreadyLiked = user.likedMovies.some(
      (movie) => movie.id === data.id
    );

    if (movieAlreadyLiked) {
      return res.status(200).json({
        msg: "Movie already added to the liked list.",
        movies: user.likedMovies,
      });
    }

    user.likedMovies.push(data);
    await user.save();

    return res.status(200).json({
      msg: "Movie added successfully.",
      movies: user.likedMovies,
    });
  } catch (error) {
    return res.status(500).json({
      msg: "Unable to add movie to liked list.",
      error: error.message,
    });
  }
};
