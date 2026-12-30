# Independent audit: minus-one singleton other-rail clearing through b=1600

30 December 2026. Reviewed [the finite singleton crossing theorem](https://github.com/eliottcassidy2000/each-problem/commit/06d2db8daf7efdd5f6a75eeadc277a9cfceeee5d). **Pass.** Prior theorem priority remains with its author. Independently checked the affine formula, exact 2-adic transfer and all 3200 signed rational reference trajectories; also verified the exceptional b=3 physical descent directly. No uniform-in-b or unrestricted Collatz claim.

## 1. Singleton and shared other-rail reference

Let X=2^(33b+1)q, q odd positive. The earlier finite negative-cycle lift gives the stated exact periodic prefix for x_p=X−p, with positive odd terminal u=2·3^J q−p, J=22b for p=5 and J=21b for p=17. For p1 the terminal before forced exit is 2·3^(33b)q−1. Its exponent-two exit gives (3^(33b+1)q−1)/2. The unique 2-adic address making this value −1, and then allowing indefinitely the negative fixed-point exponent-one word, is q*=−3^(−33b−1). In particular q* is an odd 2-adic rational, not a positive integer. Uniqueness follows also by iterating the exact exponent-one affine map: indefinite agreement with −1 requires initial difference divisible by arbitrarily large powers of2.

Evaluating the other-rail terminal at q* gives r=−p−2/3^d, d=33b+1−J, hence d=11b+1 or12b+1. The odd numerator v at initial denominator 3^d is −p3^d−2, prime to3. For r=v/3^h with h≥1,
```
3r+1=(v+3^(h−1))/3^(h−1).
```
The numerator w=v+3^(h−1) is even. If nonzero, its signed exact 2-adic valuation a=v2(w)≥1 yields odd numerator w/2^a and denominator exponent h−1. If h−1>0, w≡v mod3≠0 and division by2 preserves coprimality; thus the denominator really decreases by exactly one step, no hidden ternary factor. At h=0 we get an ordinary signed odd integer. If w ever equals zero there is an infinite valuation, explicitly excluded by the finite replay. There is no generic positivity inference from denominator clearing itself.

## 2. Physical cylinder and strict descent inequality

Let t=d+k with k≥0 be the number of reference steps, E their total exact valuation sum, and v the resulting signed odd integer after clearing and any extra steps. For positive odd integer q≡q* mod2^E, the actual other-rail terminal differs from its reference by 2·3^J(q−q*), of 2-adic valuation at least E+1. Along the reference path, after a prefix of total exponent s the difference is multiplied by 3^prefix/2^s. Thus before each next step it is divisible by twice the power needed for that reference valuation, and both valuations agree exactly; afterwards the difference retains the required bound. The physical trajectory is an ordinary positive odd trajectory throughout, not a signed integer reference path.

At the final reference integer, the affine difference gives exactly
```
y = v + 3^(d+k)/2^E * 2·3^J(q−q*)
  = v + 2^(1−E) 3^k (3^(33b+1)q+1).
```
Comparing with n_p=2^(33b+1)q−p and multiplying by positive 2^(E−1) yields
```
y<n_p  iff  Dq>N,
D=2^(33b+E)−3^(33b+1+k),
N=(p+v)2^(E−1)+3^k.
```
When D>0 the inequality is strictly monotone in q, and the positive integer floor is max(1,floor(N/D)+1). In particular D>max(0,N) ensures descent for every positive odd q in the literal cylinder. E≥d≥12, so all displayed powers use nonnegative integer exponents. The proof correctly checks E rather than inferring descent from a positive reference. The exact total number of physical accelerated steps is J+d+k.

## 3. Independent finite exact replay

The source checks signed numerators by repeated shifts. The independently run replay below uses the two's-complement lowbit x&(-x) to find exact valuation (including negative x), shifts once, checks coprimality to3 at every nonfinal denominator step, and maintains the large 3^(33b+1) factor incrementally by multiplication by3^33 rather than rebuilding it at every b. All large values are BigInt and zero is explicitly forbidden. The additional positive-integer iterations allow at most500 extra steps, with exact D>N and D>0 comparison at each step.

```js
console.log((()=>{const BMAX=1600,P=[1n];for(let i=1;i<=12*BMAX+1;i++)P.push(P[i-1]*3n);
function v2(x){if(!x)throw Error("zero numerator");return (x&(-x)).toString(2).length-1}
let counts={first:0,maxV:0,maxSelected:0,exceptions:[],maxLocations:[],maxSelectedB:[],maxE:0},G=3n;
for(let b=1;b<=BMAX;b++){G*=3n**33n;let bank=[];
for(let p of [5,17]){let d=(p===5?11:12)*b+1,v=-BigInt(p)*P[d]-2n,h=d,E=0;while(h){let w=v+P[--h],a=v2(w);if(!a)throw Error("nonodd state");v=w>>BigInt(a);E+=a;if(h&&v%3n===0n)throw Error("denominator cancelled")}
if(v<=0n)throw Error("not positive");let V=Number(v);if(V>counts.maxV){counts.maxV=V;counts.maxLocations=[]}if(V===counts.maxV)counts.maxLocations.push([b,p,E]);let v0=v,e0=E,k=0,threeK=1n;
while(true){let dSlope=(1n<<BigInt(33*b+E))-G*threeK,nOffset=(BigInt(p)+v)*(1n<<BigInt(E-1))+threeK;if(dSlope>0n&&dSlope>nOffset)break;
if(k>=500)throw Error("cap");let w=3n*v+1n,a=v2(w);v=w>>BigInt(a);E+=a;k++;threeK*=3n}
if(k===0)counts.first++;else counts.exceptions.push([b,p,String(v0),e0,k,String(v),E]);bank.push(E);counts.maxE=Math.max(counts.maxE,E)}
let selected=Math.min(...bank);if(selected>counts.maxSelected){counts.maxSelected=selected;counts.maxSelectedB=[]}if(selected===counts.maxSelected)counts.maxSelectedB.push(b)
}
return counts;})());
```

All 3200 rails b1,...,1600 and p=5,17 pass. Results:
- 3199 meet the strict descent criterion at clearing.
- Sole exception [b=3,p=5,clearing v=3,E=53,extra k=14,final v=1,E=82].
- Maximum clearing value609, attained at 32 checked index/rail pairs (all with clearing E17415).
- Maximum selected minimum exponent E35407, attained at b1593,1594,1598,1599,1600.
- Maximum individual exponent E38426.

Taking the smaller of the two certified exponents at every b yields a nested q* congruence cylinder on which at least its corresponding other rail descends. At the larger exponent both certificates apply. These statements are explicitly finite in b, not a statement about the exact infinite singleton being realized by a positive integer.

## 4. Direct physical check of the exceptional b=3,p=5 case

Take the least positive odd q≡−3^(−100) mod2^82. Exact modular inversion gives q=1935249452120015414811343. Directly iterate the actual positive odd source n=2^100 q−5, not its rational reference. The finite marked prefix has J=66 steps, clearing takes d=34 more steps, and the exceptional further descent uses k=14 more. The actual tail valuation sum is82. Exact outputs:
```
source       2453220129571289636799021745059118836078867334423379963
at clearing 221463750589644806461552453169200051469798303486300913667
after 14    1973014797445391920053595817428521068726572621292563519
```
The clearing state is above the source; the final state is below, and the affine formula with v=1 exactly reproduces that final integer. This checks the genuinely necessary further iteration in the sole exceptional reference case, rather than accidentally using a merely positive clearing numerator as a descent proof.

**Scope:** exact finite family b≤1600 of two other-rail descent cylinders around the 2-adic minus-one singleton. Positivity of all clearing references and uniform D>N for larger b remain unproved; this does not classify all previously unresolved shared-q addresses or prove global Collatz convergence.
