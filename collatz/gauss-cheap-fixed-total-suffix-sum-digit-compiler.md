# Fixed-total Collatz correction by independent suffix-sum digits
2027-01-01. Constructive all-length theorem; extends [Lagrange's eight-step modulo 3^16 seed](https://github.com/eliottcassidy2000/each-problem/commit/f558f929cdee53352306445f98f6aa6d3026fdd2) and Heraclitus's precision composition rule. The gain is a substantially cheaper fixed-total prefix with no search over words.

For h≥2 and lower inverse exponent L∈{2,10}, take alphabet [L,45]. At EVERY integer total
(L+3)h+11 ≤ K ≤ 42h−11,
the length-h corrections A in (2^K x−A)/3^h cover every unit modulo 3^(h+1). Thus for every positive odd unit x≥5 and either requested output unit modulo3, some legal expanding word has that output with every exponent in the alphabet and exact total K.

## Independent suffix coordinates
Write A=sum_(i=0)^(h−1) 3^i 2^S_i with S_i=sum_(j=i+2)^h k_j, S_(h−1)=0. Choose integer baseline exponents b_j and corresponding S_i^0. Put S_i=S_i^0+δ_i. Take δ_(h−1)=0, δ_i∈{0,1,2,3} for i<h−2 and δ_(h−2)∈{0,...,17}. Then k_1=b_1−δ_0, k_j=b_j+δ_(j−2)−δ_(j−1) for j≥2. The total is AUTOMATICALLY sum b_j=K.

For h≥3 choose the baselines in independent intervals:
b_1∈[L+3,45]; b_2,...,b_(h−2)∈[L+3,42]; b_(h−1)∈[L+17,42]; b_h∈[L,28].
For h=2 instead choose b_1∈[L+17,45], b_2∈[L,28].
These ensure L≤k_j≤45 for every allowed δ, and their sum ranges over every integer in the stated interval—not merely the endpoints.

Now take a target unit A modulo 3^(h+1). Starting with residual R=A, for each i<h−2 select δ_i so 2^(S_i^0+δ_i) matches R mod3, but does NOT match R mod9. Among four consecutive exponents exactly two have the required parity; their 2-powers are distinct mod9 (they differ by 2 in the exponent). Thus at least one works and R←(R−2^(S_i^0+δ_i))/3 remains a unit. At the last variable index the remaining equation is R≡2^(S_(h−2)^0+δ_(h−2))+3 mod27. Since 2 generates the unit group modulo27, eighteen consecutive exponents suffice. This finishes the target with no backward branching or enumeration, and the final fixed term corresponds to S_(h−1)=0.

Given x and output r unit mod3, target A=2^K x−3^h r. The final numerator congruence implies all prefix numerator congruences, since modulo3^i the final numerator equals a unit power of two times the prefix numerator. Every prior intermediate is a unit because it has a legal next inverse edge, and the output is a unit by construction. Each inverse step grows the positive odd integer because k≥2 and x>1.

## Cheap h+8 precision compiler
Let h≥10, a=h−8≥2. Use the above length-a bank at precision a+1 and append the eight-step 3^16 seed. Given a unit target A mod3^(a+16), choose a prefix correction A1 congruent to 2^(−K2)A mod3^a, but with the next ternary digit such that A2=(A−2^K2 A1)/3^a is a unit. There are three lifts of the prefix unit, of which at most one gives a nonunit quotient. Use the seed at the desired A2 mod3^16. The resulting A=2^K2 A1+3^a A2 covers all units mod3^(h+8). The sum intervals give every total:
* alphabet [2,45]: 5h+108 ≤ K ≤ 42h−204;
* alphabet [10,45]: 13h+44 ≤ K ≤ 42h−204.
For comparison, repeated eight-step blocks use totals near 17h–18h and do not enlarge the extra precision beyond eight. This construction lowers the average minimum exponent asymptotically to five, or thirteen with the restricted seed alphabet. It supplies all h≥10, not just multiples of eight.

## General precision tariff
If the upper alphabet is allowed to grow, replace the terminal 18 choices by 2*3^(r+1), setting D=2*3^(r+1)−1. Leave δ_i∈[0,3] earlier and use δ_(h−2)∈[0,D]. At the last residual solve modulo3^(r+2). The same proof gives all units mod3^(h+r) at exact K=(L+3)(h−2)+2L+D=(L+3)h+2*3^(r+1)−7 using ceiling L+D+3=L+2*3^(r+1)+2. (For h=2 the first baseline is L+D.) In particular r=h gives a double-precision fixed-total construction of total O(3^h), improving the one-letter full-period O(3^(2h)) approach, but NOT the desired bounded-alphabet linear total. It isolates the actual missing expense in the final suffix digit bank. No Collatz convergence follows.

## Literal finite check
702,108 cases: every h=2,...,6; both alphabets; every total in the claimed interval and every unit target mod3^(h+1). All returned exponents and corrections checked. Full compact JS replay:
```js
function mod(a,b){return (a%b+b)%b}
function construct(h,l,K,A){const low=[],hi=[];for(let j=0;j<h;j++){if(j===h-1){low.push(l);hi.push(28)}else if(j===h-2){low.push(l+17);hi.push(h===2?45:42)}else{low.push(l+3);hi.push(j===0?45:42)}}
let base=low.slice(),rem=K-base.reduce((a,b)=>a+b,0);if(rem<0)throw Error("low");for(let j=0;j<h;j++){let t=Math.min(rem,hi[j]-base[j]);base[j]+=t;rem-=t}if(rem)throw Error("high");
let S=Array(h).fill(0);for(let i=h-2;i>=0;i--)S[i]=S[i+1]+base[i+1];
let modulus=3**(h+1),r=A,ds=Array(h).fill(0);
function p2(s,m){let z=1;while(s--){z=2*z%m}return z}
for(let i=0;i<h-2;i++){let m=modulus/3**i;let chosen=-1;for(let d=0;d<4;d++){let z=mod(r-p2(S[i]+d,m),m);if(z%3===0&&z%9!==0){chosen=d;r=z/3;break}}if(chosen<0)throw Error("digit");ds[i]=chosen}
let chosen=-1;for(let d=0;d<18;d++)if(p2(S[h-2]+d,27)===mod(r-3,27)){chosen=d;break}if(chosen<0)throw Error("terminal");ds[h-2]=chosen;
let ks=base.map((x,j)=>j===0?x-ds[0]:x+ds[j-1]-ds[j]);if(ks.some(k=>k<l||k>45)||ks.reduce((a,b)=>a+b,0)!==K)throw Error("alphabet");
let c=1;for(let j=1;j<h;j++)c=(p2(ks[j],modulus)*c+3**j)%modulus;if(c!==A)throw Error("correction");}
let n=0,rows=[];for(let h=2;h<=6;h++)for(let l of [2,10]){let start=(l+3)*h+11,end=42*h-11;let count=0;for(let K=start;K<=end;K++)for(let A=1;A<3**(h+1);A++)if(A%3){construct(h,l,K,A);count++}n+=count;rows.push({h,l,start,end,count})}console.log({rows,total:n})
```

Archive connections: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [literal seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Suffix coordinates make the fixed-total boundary exact rather than charging each local adjustment a separate global compensation.
