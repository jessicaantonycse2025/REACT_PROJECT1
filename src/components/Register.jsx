    import {useForm} from 'react-hook-form'
    import {z} from "zod"
    import {zodResolver} from "@hookform/resolvers/zod"
    import Header from './Header'
    let schema=z.object({
        name:z.string().min(7,"Minimum 7 characters required !"),
        date: z.iso.date(),
        email: z.string().email("Enter valid email") 
    });
    function Register(){
        let{
            register,
            handleSubmit,
            formState:{errors}
        }=useForm({
            resolver:zodResolver(schema)
    });
        function registerUser(data){
            console.log(data)
            alert("User Created Successfully")
        }
        return(
            <>
            <Header/>
            <h1>REGISTRATION FORM</h1>
            
            <h3>FULL NAME:</h3>
            <form onSubmit={handleSubmit()}>
                <input type="text" placeholder="Enter your name: " {...register("name")} />
                <button type='submit'>ENTER</button>
            </form>

            <h3>EMAIL:</h3>
            <form onSubmit={handleSubmit()}>
                <input type="email" placeholder="Enter your Email:" {...register("email")} />
                <button type='submit'>ENTER</button>
            </form>
            
            <h3>DATE OF BIRTH:</h3>
            <form onSubmit={handleSubmit()}>
                <input type="date" placeholder="Enter your date of birth:" {...register("dob")} />
                <button type='submit'>ENTER</button>
            </form>

            <h3>CREATE PASSWORD:</h3>
            <form onSubmit={handleSubmit()}>
                <input type="password" placeholder="Create password:" {...register("password")} />
                <button type='submit'>ENTER</button>
            </form>

            <h3>CONFIRM PASSWORD:</h3>
            <form onSubmit={handleSubmit(registerUser)}>
                <input type="password" placeholder="Confirm password:" {...register("passeord")} />
                <button type='submit'>ENTER</button>
                
            </form>
            <div className='he'>
                <button type='submit'>SUBMIT</button>
            </div>
            
            </>
        )

    }
    export default Register;