import { UserProfile } from "@modules/user_profiles/typeorm/entities/UserProfile";
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum UserType{
    ADMIN = 'admin',
    USER = 'user'
}

@Entity('users')
export default class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    name: string;
    @Column()
    email: string;
    @Column()
    password: string;
    @Column()
    usertype: UserType;

    @OneToOne(() => UserProfile, profile => profile.user)
    @JoinColumn({ name: 'id' })
    profile: UserProfile;

    @CreateDateColumn()
    created_at: Date;
    @UpdateDateColumn()
    updated_at: Date;
}