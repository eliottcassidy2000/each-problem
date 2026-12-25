# First universal two-runner grid-conservation multiplier is 14

At threshold 1/14 for distinct positive integer speeds, the earliest positive multiplier g allowing the whole common-live occupancy grid to be constant is exactly 14. This extends [the four-sheet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2264f651f40ed2bced8a4ce9377c44e93ce4686a) and [the signed bucket criterion](https://github.com/eliottcassidy2000/each-problem/commit/f01e35acede23b77aa304de2e9ebd36c64be9dc4). It does not address three or more slow runners or general LRC.

**Proof.** Write a=dA,b=dB, gcd(A,B)=1 and A<B. The g-sheet average of h(dt), where h is the coprime pair's live indicator, equals the g'-sheet average of h at phase d' y, with g'=g/gcd(g,d), d'=d/gcd(g,d): the d'j residues permute the g' sheets and each repeats gcd(g,d) times. Thus we need only examine coprime pairs and g<=13.

The live measure is
 mu=36/49+[B2({(A-B)/14})-B2({(A+B)/14})]/(AB),
 B2(z)=z^2-z+1/6.
Indeed each individual bad indicator has mean 1/7 and Fourier coefficient sin(pi n/7)/(pi n) at n!=0. In their product on the circle only harmonics Bk and -Ak survive. The absolutely convergent product sum, product-to-sum identity, and elementary Fourier series sum_{k>=1}cos(2pi k t)/k^2=pi^2 B2({t}) give the bad intersection 1/49 plus the displayed Bernoulli difference divided by AB. Inclusion-exclusion gives the live formula. The Fourier identity follows by two integrations by parts for B2's nonzero coefficients (constant coefficient zero), and absolute convergence. Since B2 ranges over an interval of length 1/4, |mu-36/49|<=1/(4AB).

Constant occupancy requires mu=k/g. As 49 is coprime to 36 and 1<=g<=13, this value differs from 36/49 by at least 1/(49g). Therefore AB<=49g/4<=159.25, an exact finite cutoff for all coprime pairs at these multipliers.

Let r=(A-B) mod14 and s=(A+B) mod14 in 0..13. The measure numerator over denominator 196AB is 144AB+r^2-14r-s^2+14s. The following complete integer check of 308 coprime pairs with AB<=159 enumerates all nine possible integrality cases:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let cand=[],count=0;
for(let A=1;A*A<160;A++)for(let B=A+1;A*B<=159;B++){
 if(gcd(A,B)!==1)continue;count++;
 let r=((A-B)%14+14)%14,s=(A+B)%14;
 let num=144*A*B+r*r-14*r-s*s+14*s,den=196*A*B;
 for(let g=1;g<14;g++)if(g*num%den===0)cand.push([A,B,g,g*num/den]);
}
if(count!==308||cand.length!==9)throw Error('census');
for(let [A,B,g,k] of cand){
 let nearZero=g-gcd(A,g)-gcd(B,g)+gcd(gcd(A,B),g);
 if(nearZero===k)throw Error('not excluded');
}
console.log(cand);
```
The candidates are (1,4) and (3,4) at g=4,8,12 with mu=3/4; (1,11),(2,11),(3,11) at g=11 with mu=8/11. All fail: near phase zero, since g<14, only exactly integral phases are bad and every nonzero rational residue distance is >=1/g>1/14. The count is thus g-gcd(A,g)-gcd(B,g)+1. At the first six cases this is g-4 rather than 3g/4, and for the last three it is zero rather than eight.

At g=14 choose (A,B)=(1,2). Its two live intervals in units 1/28 are [2,13] and [15,26]. The signed endpoint buckets in phase y=14t mod1 are left (0,1/2), right (1/2,0), cancelling exactly. Thus the occupancy equals 11 a.e. (mu=11/14). This proves the least g is fourteen, matching the denominator but by an arithmetic cutoff and a physical witness, not by assuming all endpoints align.
