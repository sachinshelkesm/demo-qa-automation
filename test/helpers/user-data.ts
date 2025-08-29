interface IUser {
    username: string;
    password: string;
  }
  
  interface IUsers {
    [key: string]: IUser;
  }
  
  export const USERS_DATA = {
    STANDARD_USER: {
     username: process.env.USER_USERNAME || '',
        password: process.env.USER_PASSWORD || '',
    },
  };
 