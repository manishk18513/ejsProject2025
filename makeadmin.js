const User =require('./models/User');
const bcrypt= require('bcrypt');
async function makeadmin() {
    try{
        let user= await User.findOne({email:'naman@gmail.com'});
        if(user){
            console.log('user updated....')
        }else{
            let user=new User();
        user.firstName = 'aman';
        user.lastName = 'kumar';
        user.email = 'naman@gmail.com';
        let encryptredPassword = bcrypt.hashSync('12345', 10);
        user.password = encryptredPassword;
        user.userType= 'Admin';
        await user.save();
        console.log('user saved secuessfuly');

        }
        


    }catch(err){
        console.log(err);

    }
    
}
module.exports=makeadmin;