# #366: independent pure-cube row certificate by a powerful-predecessor projection

For the exact finite premise [Predecessors200](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/FinishDirect.lean#L11) of the [Nam–Nam reduction](https://github.com/NathanNam/erdos366-chebotarev/tree/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce), the pure cube row y=z=1 alone contains 10,822,639,408 tests, over half the cost of the finite domain. Here is a different exact algorithm: generate only 294,880 possible x, then test a quadratic factor rather than the cubic predecessor. Independent full replay of this row gave zero hits. This is a verified computational partial result, not a Lean kernel evaluation of the whole finite premise.

## Lemma

If x>1 and x^3-1 is powerful, then:
1. x-1 either is powerful or equals 3 times a powerful integer coprime to 3;
2. Q(x)=(x^2+x+1)/3^[x≡1 mod 3] is powerful.

Indeed gcd(x-1,x^2+x+1)=gcd(x-1,3). If x≡1 mod3, x^2+x+1 has exactly one factor of 3 because x=1+3u gives 3(1+3u+3u²). All other primes are confined to one factor. Thus x-1 cannot have a valuation one except possibly at 3, and Q must be powerful. Also every prime divisor of Q is 1 mod3: it is not 3, and x has exact multiplicative order three at such a prime. These conditions are necessary, not asserted sufficient (though it would be possible to add the precise 3-adic combination).

For any powerful integer t, its representation t=a²b³ with b squarefree is unique. Therefore enumerate x=1+c a² b³ with c=1 or 3; in the latter branch require 3∤ab. This enumerates all possible x, with no duplicate between the branches. The exact row cutoff is X=10,822,639,409, since X^6≤2^200<(X+1)^6. The enumeration need only b≤2211, the exact cube-root cutoff, and a²cb³≤X-1.

Every Q is <=117129523788062508691 < 11001^5=161124218311210055001. Trial only the 661 primes p≡1 mod3 through 11000. Reject if p divides Q once, otherwise strip its full power. At the end the residual contains at most four prime factors counting multiplicity. In that range a number is powerful exactly when it is a square or cube (including 1). All tests can be made exactly with integer arithmetic; no factoring of the large residual is needed. This shares the residual-power principle of the source search but changes which candidates and which polynomial are fed to it.

## Replayed results

- c=1: 222,791 candidate x.
- c=3: 72,089 candidate x.
- Total 294,880 (rather than 10,822,639,408 x).
- Rejected by a simple prime factor of Q: 225,186.
- Residual square/cube tests: 69,694 (52,695 and 16,999 in the two branches).
- Zero hits.

The reduction is a factor of more than 36,000 in candidate count for this row. There is no claim that the remaining noncube rows are checked here.

## Exact replay (JavaScript)

All Number integer arithmetic in the enumeration and modular root filter is within the 53-bit exact range; large polynomial and residual operations use BigInt. The approximate root initializer is corrected by exact inequalities and thus is not a correctness assumption. The run used Math.floor(Math.cbrt(X-1))=2211, now explicit and asserted.

```js
const X=10822639409, LIM=11000, Z=BigInt(X);
const assert=b=>{if(!b)throw Error("assertion")};
assert(Z**6n<=2n**200n&&(Z+1n)**6n>2n**200n);
assert(2211n**3n<=Z-1n&&2212n**3n>Z-1n);
assert(BigInt(LIM+1)**5n>Z*Z+Z+1n);
let primes=[], sieve=new Uint8Array(LIM+1);
for(let p=2;p<=LIM;p++){
 if(sieve[p])continue;
 if(p%3===1)primes.push(p);
 for(let q=p*p;q<=LIM;q+=p)sieve[q]=1;
}
let sf=new Uint8Array(2212);sf.fill(1);sf[0]=0;
for(let d=2;d*d<sf.length;d++)
 for(let j=d*d;j<sf.length;j+=d*d)sf[j]=0;
function ispow(n,e){
 if(n===1n)return true;
 let a=BigInt(Math.floor(Math.pow(Number(n),1/e)));
 while(a**BigInt(e)>n)a--;
 while((a+1n)**BigInt(e)<=n)a++;
 return a**BigInt(e)===n;
}
let tested=0,rejected=0,powerchecks=0,hits=[],rows=[0,0],by=[0,0];
for(let c of [1,3])for(let b=1;b<sf.length;b++){
 if(!sf[b]||(c===3&&b%3===0))continue;
 const B=c*b*b*b;if(B>X-1)break;
 for(let a=1;a*a*B<=X-1;a++){
  if(c===3&&a%3===0)continue;
  let x=a*a*B+1;tested++;rows[c===1?0:1]++;
  let q=BigInt(x)*BigInt(x)+BigInt(x)+1n;
  if(x%3===1)q/=3n;
  let bad=false;
  for(const p of primes){
   let r=x%p;
   if((r*r+r+1)%p!==0)continue;
   let P=BigInt(p);
   assert(q%P===0n);q/=P;
   if(q%P!==0n){bad=true;break;}
   do{q/=P;}while(q%P===0n);
  }
  if(bad){rejected++;continue}
  powerchecks++;by[c===1?0:1]++;
  if(ispow(q,2)||ispow(q,3))hits.push({x,q:String(q),c,b,a});
 }
}
assert(tested===294880&&rejected===225186&&powerchecks===69694&&hits.length===0);
console.log({primes:primes.length,rows,by,tested,rejected,powerchecks,hits});
```

## Relation to the full proof

The source [statement audit](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/statement-audit.md) and [search note](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/search-note.md) distinguish its two premises. The pure-cube branch of Hypothesis B is now independently checked by a much smaller search; the other 10,704,269,259 cases remain outside this check. The source's four full external runs are separate evidence. Its Chebotarev premise is a classical consequence of effective Chebotarev as argued in the [derivation](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/docs/chebotarev-derivation.md), with [Das–Kadiri–Ng](https://arxiv.org/html/2508.09480v1) as input; I read the definitions and derivation, not a fresh Lean replay. No assertion of complete independent kernel verification of #366.

Archive bridges: [Lucas/Mersenne factor chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) motivate the factor chain; [shared valuation in polygonal cutoff](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8) motivates retaining the exact lone shared prime; [marked lattice Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) motivates isolating the gcd before applying constraints. The distinct norm-block class reads used in the Sierpiński work are a parallel: factor labels are stronger than testing total size.

Next: this projection relies on a rational factor of x³y⁴z⁵−1 and therefore does not extend mechanically to the irreducible noncube coefficients. Look for analogous exact divisor projections for perfect-square endpoints, or a uniform finite-row certificate for the noncube coefficients.
