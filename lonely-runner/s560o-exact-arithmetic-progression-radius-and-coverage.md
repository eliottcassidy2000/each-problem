# S560o transfer — exact loneliness radius of every primitive arithmetic progression and its divisor-sieve status

Read [the actual source](https://github.com/eliottcassidy2000/math/commit/fd2e50eb655d054507b0d3df2656a615cd64cd2c) and simulation. Its correlation of sumset excess with clearance cannot justify that a counterexample is sumset-minimal. The distinct-pair sumset equality claim also needs size qualifications (e.g. {1,2,4,5} has 5=2k-3 restricted sums without being an AP). The entire actual AP lane, however, admits an exact closed formula.

Let V={a,a+d,...,a+(m-1)d}, a,d positive integers, m>=2, gcd(a,d)=1; put b=a+(m-1)d. Then

    M(V) = 1/2                             if d even,
           1/2 - (b-a)/(2d(a+b))           if d odd.

For a nonprimitive AP first divide by gcd(a,d); scale does not change M.

## Lower bound and upper bound in the short safe-arc regime
The same residue of all speeds modulo d makes the even case attain 1/2 at a suitable unit numerator over d. For odd d choose k so that a k mod d is (d-1)/2. At t=k/d+1/[d(a+b)], the physical phases form a linear progression centered at 1/2, with endpoint distances precisely the displayed radius. This includes d=1, where k=0.

For an arbitrary t with M at that time >1/4, every velocity phase lies in an arc [h,1-h] of length <1/2. Choose nearest integer k to dt and write dt=k+u, |u|<=1/2. Consecutive phases cannot wrap while staying in this arc because a wrap would create a jump of magnitude >=1/2. Hence they form an ordinary linear progression of step u, with center

    c= a k/d + (a+b)u/(2d) - z

for an integer z. Its clearance is 1/2 - |c-1/2| - (b-a)|u|/(2d). Write A=(a+b)/(2d), B=(b-a)/(2d)<A. By the triangle inequality,

    |c-1/2| + B|u| >= (B/A)|a k/d-z-1/2|.

For odd d the final absolute value is at least 1/(2d), giving exactly the claimed upper bound. For d>=3 odd the lower bound already exceeds 1/4, so this proves equality. For d=1 the same argument proves equality when b<=3a, including b=3a by excluding any strictly better value.

## The remaining long consecutive AP (d=1, b>3a)
For any t in [0,1/2], by the circular pigeonhole principle on b+1 points 0,t,...,bt, some integer 1<=q<=b has ||qt||<=1/(b+1). If a<=q<=b, this is already <=a/(a+b), as a>=1. If 2<=q<a, put k=ceil(a/q). The speed kq lies in [a,a+q-1] subset [a,b], and

    ||kqt|| <= k/(b+1) <= ceil(a/2)/(b+1) <= a/(a+b).

The last inequality follows from ceil(a/2)<=3a/4 (a>=2) and b>3a. If q=1<a, normalized t<=1/(b+1). At t<=1/(a+b), speed a has distance <=a/(a+b); otherwise b t lies in [b/(a+b),1), so speed b has distance <=a/(a+b). All cases give the exact upper bound. This proves the formula for every primitive AP, not just a finite height box.

## The joint extremum is not a tightness classifier
For m=n-1, every primitive AP with d>=2 is strictly safe at level 1/n. When d=1, M=a/(2a+m-1), equal to 1/n iff a=1. Thus the standard AP is the only primitive tight AP.

Moreover the AP covers every modulus q=2,...,n by divisibility iff gcd(d,L)=1, L=lcm(1,...,n), and a is NOT congruent to d modulo n. Necessity of coprime d follows since any prime dividing d cannot divide any speed. When d is a unit modulo all q<=n, m consecutive residues cover every q<=m, and at q=n the only missed class is a-d. Therefore all fully sieve-covered primitive APs are strictly safe even though they minimize the distinct-pair sumset. For d=1, exactly n-1 of the n residue classes of a are covered; infinitely many additive minima have maximal coverage. The source's standard AP actually misses q=n.

## Exact independent replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let m=2;m<=15;m++)for(let a=1;a<=20;a++)for(let d=1;d<=9;d++)if(gcd(a,d)===1){
 let V=Array.from({length:m},(_,i)=>a+i*d),b=V.at(-1);
 let pn=d%2?d*(a+b)-(b-a):1,pd=d%2?2*d*(a+b):2;
 let bestN=0,bestD=1;
 for(let i=0;i<m;i++)for(let j=i;j<m;j++){
  let q=V[i]+V[j];for(let p=1;p<=q/2;p++){
   let z=q;for(let v of V){let r=v*p%q;z=Math.min(z,r,q-r)}
   if(z*bestD>bestN*q){bestN=z;bestD=q}
  }
 }
 if(bestN*pd!==pn*bestD)throw Error("radius");
 let covered=true,L=1,n=m+1;
 for(let q=2;q<=n;q++){L=L/gcd(L,q)*q;if(!V.some(v=>v%q===0))covered=false}
 if(covered!==(gcd(d,L)===1&&(a-d)%n!==0))throw Error("coverage");
 checks++;
}
console.log(checks);
```

The finite replay uses the exact pair-sum clock list including self-pairs (the continuous minimum of tent phases attains its maximum at an opposing-slope tie or peak). It is independent of the AP formula. Compare the [height-volume atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) and [the primitive divisor-sieve density](https://github.com/eliottcassidy2000/each-problem/commit/f6e17d62eaffcab4655d201c6bf559188eed3b86). This is a complete formula for APs, not a proof that other tight sets or counterexamples must be APs.
