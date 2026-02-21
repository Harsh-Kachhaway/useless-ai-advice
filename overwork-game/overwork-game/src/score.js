export let score = 5000;

export function addScore(val){
    score += val;
}

export function spendScore(val){
    if(score >= val){
        score -= val;
        return true;
    }
    return false;
}