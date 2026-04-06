import * as dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(__dirname, ".env") });

import { AppDataSource } from "./src/Database/Connection";
import { User } from "./src/Database/Models/User";
import { HashString } from "./src/Utils/Hash";

async function resetAdmin() {
    await AppDataSource.initialize();
    const userRepo = AppDataSource.getRepository(User);
    const admin = await userRepo.findOneBy({ username: "admin" });
    
    if (admin) {
        const hash = await HashString("AdminUS");
        admin.password = hash;
        await userRepo.save(admin);
        console.log("Admin password updated successfully with hash:", hash);
    } else {
        console.log("Admin user not found");
    }
    await AppDataSource.destroy();
}

resetAdmin().catch(console.error);
