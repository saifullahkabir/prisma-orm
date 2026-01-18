import { prisma } from "./lib/prisma";

async function run() {
  // const createUser = await prisma.user.create({
  //   data: {
  //     name: "Saif Saifa",
  //     email: "saifsaifa@gmail.com",
  //   },
  // });
  //   console.log("Created User: ", createUser);

  //* create post for user id = 1
  // const createPost = await prisma.post.create({
  //   data: {
  //     title: "This is title!",
  //     content: "This is a content",
  //     authorId: 1,
  //   },
  // });
  // console.log('created post:', createPost);

  //* create Profile
  //   const createProfile = await prisma.profile.create({
  //     data: {
  //       bio: "its my bio",
  //       userId: 1,
  //     },
  //   });
  //   console.log('created profile:' ,createProfile);

  //* Retrive all User
  // const users = await prisma.user.findMany({
  //   // include: {
  //   //   posts: true,
  //   //   profile: true,
  //   // },
  //   select: {
  //     id:true,
  //     name: true,
  //     email: true,
  //     posts: true,
  //     profile:true
  //   }
  // });
  // console.dir(users, { depth: Infinity });

  //* Update user data
  // const updateUser = await prisma.profile.update({
  //   where: {
  //     userId: 1,
  //   },
  //   data: {
  //     bio: "Web Developer",
  //     dateOfBirth: "2004-10-15T19:47:23.676Z",
  //   },
  //   select: {
  //     id: true,
  //     bio: true,
  //     user: {
  //       select: {
  //         id: true,
  //         name: true,
  //         email: true,
  //       },
  //     },
  //   },
  // });
  // console.log("updated user: ", updateUser);

  //* delete user
  // const deleteUser = await prisma.user.delete({
  //   where: {
  //     id: 3,
  //   },
  // });
  // console.log("deleted", deleteUser);

  //* delete post
  // const deletePost = await prisma.post.delete({
  //   where: {
  //     id: 2,
  //   },
  // });
  // console.log("deleted ", deletePost);

  //* get user data by id
  //   const getUserDataById = await prisma.user.findUnique({
  //     where: {
  //       id: 3,
  //     },
  //     include: {
  //       posts: true,
  //       profile: true
  //     }
  //   });
  //   console.log(getUserDataById);

  //* upsert user
  const upsertUser = await prisma.user.upsert({
    where: {
      email: "saifullah@gmail.com",
    },
    update: {
      name: "Saifullah Kabir",
    },
    create: {
      name: "Mr. Saifullah Kabir",
      email: "saifullah@gmail.com  "
    },
  });
  console.log(upsertUser);
}

run();
