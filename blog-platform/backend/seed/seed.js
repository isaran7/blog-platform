// Seed script - populates the database with sample users, posts, and comments
// Run with: npm run seed

const dotenv = require('dotenv');
const connectDB = require('../config/db');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

dotenv.config();

const seedUsers = [
  { name: 'Alice Johnson', email: 'alice@example.com', password: 'password123', bio: 'Frontend developer and coffee enthusiast.' },
  { name: 'Brian Smith', email: 'brian@example.com', password: 'password123', bio: 'Backend engineer who loves databases.' },
  { name: 'Chloe Martin', email: 'chloe@example.com', password: 'password123', bio: 'Full-stack dev, writes about web tech.' },
];

const samplePosts = [
  {
    title: 'Getting Started with the MERN Stack',
    content:
      'The MERN stack combines MongoDB, Express, React, and Node.js into a powerful toolkit for building modern web applications. In this post we walk through setting up a project from scratch, structuring folders sensibly, and wiring the frontend to the backend with a clean API layer. We also cover common pitfalls beginners run into, like CORS misconfiguration and forgetting to hash passwords.',
    category: 'Web Development',
    tags: ['mern', 'mongodb', 'react', 'node'],
  },
  {
    title: 'Understanding JWT Authentication',
    content:
      'JSON Web Tokens are a compact way to represent claims between two parties. This post explains how JWTs work, how to issue them after login, how to store them safely on the client, and how to verify them on protected routes using middleware. We also discuss token expiry strategies and refresh tokens.',
    category: 'Security',
    tags: ['jwt', 'auth', 'security'],
  },
  {
    title: 'CSS Grid vs Flexbox: When to Use Which',
    content:
      'Both CSS Grid and Flexbox solve layout problems, but they shine in different situations. Flexbox is ideal for one-dimensional layouts like navbars, while Grid excels at two-dimensional layouts like full page structures. This post breaks down practical examples of each with code snippets.',
    category: 'CSS',
    tags: ['css', 'grid', 'flexbox'],
  },
  {
    title: 'Designing RESTful APIs the Right Way',
    content:
      'A well-designed REST API is predictable, consistent, and easy to consume. This post covers naming conventions for endpoints, proper use of HTTP verbs and status codes, versioning strategies, and how to structure error responses so frontend developers have an easier time.',
    category: 'Backend',
    tags: ['api', 'rest', 'backend'],
  },
  {
    title: 'A Beginner Guide to MongoDB Schema Design',
    content:
      'Unlike relational databases, MongoDB gives you flexibility in how you model data, which can be a blessing and a curse. This post discusses embedding versus referencing, when to normalize data, and how Mongoose schemas help enforce structure while keeping documents flexible.',
    category: 'Database',
    tags: ['mongodb', 'mongoose', 'database'],
  },
  {
    title: 'Building Responsive UIs Without a Framework',
    content:
      'You do not always need a heavy UI framework to build a responsive interface. This post walks through building a responsive blog layout using plain CSS, media queries, and modern layout techniques like clamp() and container queries.',
    category: 'CSS',
    tags: ['css', 'responsive', 'frontend'],
  },
];

const sampleCommentTexts = [
  'This was really helpful, thanks for writing it up!',
  'I ran into the exact same issue last week, great explanation.',
  'Could you do a follow up post on this topic?',
  'Clear and concise, exactly what I needed.',
  'Bookmarking this for later, solid breakdown.',
  'I disagree slightly on one point but overall great read.',
  'This helped me finally understand the concept, thank you!',
  'Looking forward to more posts like this one.',
];

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Comment.deleteMany();
    await Post.deleteMany();
    await User.deleteMany();

    console.log('Creating users...');
    const createdUsers = [];
    for (const userData of seedUsers) {
      const user = await User.create(userData);
      createdUsers.push(user);
    }

    console.log('Creating posts...');
    const createdPosts = [];
    for (let i = 0; i < samplePosts.length; i++) {
      const author = createdUsers[i % createdUsers.length];
      const post = await Post.create({ ...samplePosts[i], author: author._id });
      createdPosts.push(post);
    }

    console.log('Creating comments...');
    let commentIndex = 0;
    for (const post of createdPosts) {
      const numComments = Math.random() > 0.5 ? 2 : 1;
      for (let j = 0; j < numComments; j++) {
        const commenter = createdUsers[(commentIndex + j) % createdUsers.length];
        await Comment.create({
          content: sampleCommentTexts[commentIndex % sampleCommentTexts.length],
          author: commenter._id,
          post: post._id,
        });
        post.commentCount += 1;
        commentIndex++;
      }
      await post.save();
    }

    console.log('Seed data created successfully!');
    console.log(`Users: ${createdUsers.length}, Posts: ${createdPosts.length}, Comments: ${commentIndex}`);
    console.log('Sample login: alice@example.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
