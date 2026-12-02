// Code game mô phỏng trận chiến tom và jerry áp dụng kiến thức đã học
/**
 * Heal/HP: máu
 * Atk: chỉ số tấn công
 * dùng object để xây dụng nhân vật với các thuộc tính trên
 */

const player1 = {
    name: "Tom",
    hp: 1000,
    atk: 50,
    defender: 25,
    attack(target) {
        let damage = target.defender > this.atk ? 0 : this.atk - target.defender;
        target.hp -= damage;
        return `${this.name} tấn công ${target.name} gây ra ${damage} sát thương. ${target.name} còn lại ${target.hp} máu`;
    },
    isAlive() {
        return this.hp > 0;
    },
};


const player2 = Object.assign({}, player1);
player2.name = "Jerry";
function battle(player1, player2) {
    let round = 1;
    while (player1.isAlive() && player2.isAlive) {
        console.log(`--- Round ${round} ---`);
        if (round % 2 !== 0) {
            console.log(player1.attack(player2));
        } else {
            console.log(player2.attack(player1));
        }
        round++;
    }
    if (player1.isAlive()) {
        console.log(`${player1.name} thắng!`);
    } else {
        console.log(`${player2.name} thắng!`);
    }
}

battle(player1, player2);
