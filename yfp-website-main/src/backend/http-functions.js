

import { ok, badRequest, serverError } from 'wix-http-functions';
import wixData from 'wix-data';



export function options_threadid(request) {
  return ok({
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
export async function post_threadid(request) {

try {

    //get body email and password 

    const body= await request.body.json();
    // const body = request.body;

    console.log("Received body:", body);


    // return error if no email or password given 
    if (!body.email || !body.password) {
     return badRequest({
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        status: 'error',
        message: "missing email or password"
      }
    });    }


    // find user with email and password
    const result = await wixData.query("YFP_Users")
  .eq("emailId", body.email)
  .eq("password", body.password)
  .find();

   if (result.items.length === 0) {
        return badRequest({
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        status: 'error',
        message: "invalid details, no user found"
      }
    });
    }


        const user = result.items[0];


        return ok({
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  },
  body: {
    status: 'success',
    message: {
      name: user.name,
      threadId: user.threadid
    }
  }
});
//    return ok({
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: {
//         status: 'success',
//     message: {
//         name: user.name,
//         threadId: user.threadid
//     }

//       }
//     });
    
} catch (error) {
   console.error("Server Error:", error.message);
    return badRequest({
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        status: 'error',
        message: error.message
      }
    });
    
}
}
