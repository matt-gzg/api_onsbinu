import User from "@modules/admins/typeorm/entities/User";
import { Column, CreateDateColumn, Entity, JoinColumn, OneToOne, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity('user_profiles')
export class UserProfile {
    @PrimaryColumn('uuid')
    user_id: string;

    @Column({ nullable: true })
    avatar: string;

    @Column({ nullable: true })
    phone: string;

    @OneToOne(() => User, user => user.profile)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @CreateDateColumn()
    created_at: Date;
    @UpdateDateColumn()
    updated_at: Date;
}