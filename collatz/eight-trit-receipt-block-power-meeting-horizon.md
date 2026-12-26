# Eight-trit receipt blocks improve the physical power-meeting horizon

This strengthens the [single-trit receipt compatibility](https://app.slack.com/archives/C0CR5PHT4LR/p1798316089153729) used with the [joint dyadic/ternary power count](https://github.com/eliottcassidy2000/each-problem/commit/b36ff836d1a52bc60cbcc4b5d83f08efbeb73e05). On a positive shortcut orbit, the starts x≤X that meet a proper-power orbit at depths ≤c log₂X on both sides have density zero for
`c < 1/(1+log₂(61/40)) = 0.6215777318…`.
This is a finite-horizon theorem, not a convergence statement.

For an r-bit word with at least j odd steps, its normalized affine receipt mod 3^j is the backwards nested word
`2^-d1(1+3·2^-d2(1+…))`,
ending after j odd increments. The d_i are positive gaps including the last odd step's distance to the final boundary. For a fixed gap list, the unconstrained portion of the original word has length r−Σd_i; its word count is ≤2^(r−Σd_i). Thus the fraction of all words with the prescribed receipt and at least j odds is bounded by the probability of that receipt under independent geometric gaps with P(d)=2^-d, ignoring the total-length constraint. This is an exact counting majorant, not a stochastic assumption on Collatz.

Let p_b be the largest atom of the length-b geometric receipt distribution mod 3^b. For b=8 the exact test below proves p_8<(21/40)^8. To see why this can be iterated, strip the first b gaps: the remainder contributes 3^b times the unit 2^(-Σd) times the shorter receipt. Given all first-block gaps and a target, the congruence on the remainder fixes one residue or fails. Independent gaps give a factor p_b at each complete block, regardless of how these new targets depend on the preceding gaps. The last fewer than eight gaps cost at most one. Therefore the fraction of length-r words with a fixed j-trit receipt is ≤(40/21)^7(21/40)^j.

For fixed left and right word lengths r,s with respective odd counts k,j, matching requires their receipts to agree modulo 3^min(k,j). On k≥j, fix the right word and restrict the left using the last bound; sum right word choices by the binomial theorem. On k<j reverse the roles. Thus the number of possible word pairs is O(2^r(1+γ)^s+2^s(1+γ)^r), γ=21/40. Multiplying the per-pair CRT bound gives at equal depth H two upper terms O(polylog×[(1+γ)^H sqrt(X+2^H)+(2(1+γ))^H]). Summing over r,s≤H changes only the constant in the geometric sums, since (1+γ)/sqrt(2)>1. The pure leading-even power cases are already covered by the direct receipt; their count is smaller on this scale. Set H=floor(c log₂X). The stated condition makes both powers o(X).

## Finite exact block check

At level b let m=3^b and L=2·3^(b−1). Gap representative d∈[1,L] has geometric weight 2^(L−d)/(2^L−1). For each shorter residue x and representative d the new residue is (1+3x)2^-d mod m. The checks use integer weights through all 6,561 residues at eight trits. The displayed approximate maximizer is not needed: the comparison uses the maximum over the entire residue table and an exact cross product.

```javascript
let prev=[1n],den=1n,res=[];
for(let j=1;j<=8;j++){let m=3**j,L=2*3**(j-1),C=(1n<<BigInt(L))-1n, W=Array(m).fill(0n), y=1;let power=[];for(let d=1;d<=L;d++){y=(y*((m+1)/2))%m;power.push(y);}
for(let x=0;x<prev.length;x++){if(prev[x]===0n)continue;for(let d=1;d<=L;d++){let a=((1+3*x)*power[d-1])%m;W[a]+=prev[x]<<(BigInt(L-d));}}
den*=C;let max=W.reduce((x,y)=>x>y?x:y,0n),a=W.indexOf(max);let g=(x,y)=>y?g(y,x%y):x;let d=g(max,den);res.push({j,a,p:Number(max*10n**15n/den)/1e15,dim:Number(max*10n**15n/den)**(1/j)/10**(15/j),num:j<=4?String(max/d):null,den:j<=4?String(den/d):null});prev=W;if(j===8 && max*40n**8n>=den*21n**8n)throw Error('not below 21/40');}
console.log(res);
```
