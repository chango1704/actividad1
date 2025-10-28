const mysql= require('mysql2/promise');

async function main(balance,fromId,toId){
    const connection= await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'bank'
    });

    try{
        await connection.beginTransaction(); 

        await connection.execute(
            'UPDATE account SET balance = balance - ? WHERE id = ?',
            [balance, fromId]
        )

        await connection.execute(
            'UPDATE account SET balance = balance + ? WHERE id = ?',
            [balance, toId]
        )

        await connection.commit();
        console.log("Everything works fine :D ")
    } 
    
    catch(err){
        await connection.rollback(); 
        console.log("Something went wrong D:", err.message)
    }

    finally{ 
        await connection.end();
    }
}
main(500,1,2);