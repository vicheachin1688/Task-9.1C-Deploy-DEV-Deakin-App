import {db} from "./firebase";
import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    limit,
} from "firebase/firestore";
import bcrpy from "bcryptjs";

//Get user by email (lowercased)
async function getUserByEmail(email) {
    const q= query (
        collection(db, "users"),
        where("email", "==", email.toLowerCase()),
        limit(1)
    );
    
    const snap = await getDocs(q);
    if (snap.empty) 
        return null;

    const doc = snap.docs[0];
    return {id: doc.id, ...doc.data()};
}

//sign up create user doc
export async function signUpUser({ firstName, lastName= "", email, password})
{
    //prevent duplicate
    const existing = await getUserByEmail(email);
    if(existing) throw new Error ("Email already registered");

    const toSave ={
        firstName,
        lastName,
        email: email.toLowerCase(),
        password: await bcrpy.hash(password, 10),
        createAt: Date.now(),
    };

    const ref = await addDoc(collection(db,"users"), toSave);
    return {id: ref.id, ...toSave};
}

//login: check email + bcrypt compare
export async function loginUser({email, password}) {
    const user = await getUserByEmail(email);
    if(!user) throw new Error("Invalid email or password");
    const ok = await bcrpy.compare(password, user.password);
    if(!ok) throw new Error("Invalid email or password");
    //caller can store minimal info in local storage
    return user; 
}