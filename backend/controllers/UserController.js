const User = require("../models/UserModel");

module.exports.getLikedMovies = async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });
    if (user) {
      return res.status(200).json({ msg: "success", movies: user.likedMovies });
    }

    return res.status(200).json({ msg: "User with given email not found.", movies: [] });
  } catch (error) {
    return res.status(500).json({ msg: "Error fetching movies." });
  }
};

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

module.exports.removeFromLikedMovies = async (req, res) => {
  try {
    const { email, movieId } = req.body;

    if (!email || !movieId) {
      return res.status(400).json({
        msg: "Email and movieId are required.",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        msg: "User with given email not found.",
        movies: [],
      });
    }

    user.likedMovies = user.likedMovies.filter((movie) => movie.id !== movieId);
    await user.save();

    return res.status(200).json({
      msg: "Movie removed successfully.",
      movies: user.likedMovies,
    });
  } catch (error) {
    return res.status(500).json({
      msg: "Unable to remove movie from liked list.",
      error: error.message,
    });
  }
};
