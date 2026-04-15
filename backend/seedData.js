import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Movie from './models/Movie.js';
import Show from './models/Show.js';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const moviesData = [
  {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/s3TBrRGB1invgHDrB6luOGmzG04.jpg',
    genre: 'Action, Sci-Fi',
    duration: 148,
    rating: 8.8,
  },
  {
    title: 'Avatar: The Way of Water',
    description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na\'vi race to protect their home.',
    poster: 'https://image.tmdb.org/t/p/w500/t6HIqrHezINNdIE1O189yEU5L44.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/mKL1UuGikmQ8H18l80j00oYq9W2.jpg',
    genre: 'Action, Adventure, Sci-Fi',
    duration: 192,
    rating: 7.6,
  },
  {
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QlsUUHXjNpePjD0oEsn03X8.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/pIfoaKihkG4xK2d7G4e08s61DPE.jpg',
    genre: 'Sci-Fi, Drama',
    duration: 169,
    rating: 8.6,
  },
  {
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',
    genre: 'Action, Crime, Drama',
    duration: 152,
    rating: 9.0,
  }
];

const seedData = async () => {
  try {
    await connectDB();

    await Movie.deleteMany();
    await Show.deleteMany();
    await User.deleteMany();

    const createdMovies = await Movie.insertMany(moviesData);

    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@cinemapp.com',
      password: adminPassword,
      isAdmin: true,
    });
    const regularPassword = await bcrypt.hash('user123', salt);
    const regularUser = new User({
      name: 'John Doe',
      email: 'user@cinemapp.com',
      password: regularPassword,
      isAdmin: false,
    });

    // Mongoose pre save hook is disabled in insertMany, but triggers for .save()
    // However, we manually hashed above to avoid double hashing just in case for script
    
    // Oh wait, User schema HAS `pre('save')`. We shouldn't pre-hash here if we use `.save()` unless we bypass it. 
    // Let's just create raw and let the hook trigger!
    
    await User.create({ name: 'Admin User', email: 'admin@cinemapp.com', password: 'adminpassword', isAdmin: true });
    await User.create({ name: 'John Doe', email: 'user@cinemapp.com', password: 'userpassword', isAdmin: false });

    console.log('Admin user created: admin@cinemapp.com / adminpassword');

    // Create some shows for the first movie
    const shows = [
      {
        movie: createdMovies[0]._id,
        theater: 'PVR IMAX',
        date: new Date(),
        time: '10:00 AM',
        basePrice: 15,
      },
      {
        movie: createdMovies[0]._id,
        theater: 'PVR IMAX',
        date: new Date(),
        time: '02:00 PM',
        basePrice: 15,
      },
      {
        movie: createdMovies[1]._id,
        theater: 'Cinepolis 4DX',
        date: new Date(),
        time: '06:00 PM',
        basePrice: 20,
      }
    ];

    await Show.insertMany(shows);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with seed data: ${error}`);
    process.exit(1);
  }
};

seedData();
