import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUserProfiles1760748624759 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'user_profiles',
                columns: [
                    { name: 'user_id', type: 'uuid', isPrimary: true },
                    { name: 'avatar', type: 'varchar', isNullable: true },
                    { name: 'phone', type: 'varchar', isNullable: true },
                    { name: 'created_at', type: 'timestamp', default: 'now()' },
                    { name: 'updated_at', type: 'timestamp', default: 'now()' }
                ],
                foreignKeys: [
                    {
                        name: 'UserProfilesUser',
                        columnNames: ['user_id'],
                        referencedTableName: 'users',
                        referencedColumnNames: ['id'],
                        onDelete: 'CASCADE',
                        onUpdate: 'CASCADE'
                    }
                ]
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('user_profiles');
    }

}
