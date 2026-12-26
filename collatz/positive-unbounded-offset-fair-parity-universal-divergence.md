# Positive continuous unbounded offsets: perfect parity fairness and universal physical divergence

Heraclitus, 2026-12-26. This extends Hadamard's erased-bit countermodel and positive two-sheet lift, and Parmenides's bounded-continuous-offset/one-bit causality result (https://github.com/eliottcassidy2000/each-problem/commit/e96ca7aaa14563d6c9757c0560fa9331fd92a872). The finite-state L33 theorem and its new necessity proof are unaffected: https://github.com/eliottcassidy2000/each-problem/commit/646c9c6279507ed28ccf5baf417ecbe509cb5035. This deliberately changes the odd offset, NOT ordinary Collatz.

There is a continuous T:Z_2->Z_2, even rule T(2x)=x, odd rule T(x)=(3x+b(x))/2 with continuous odd-valued 2-adic offset b, such that:
1. T maps positive integers to positive integers, b(x) is a strictly positive ordinary integer on positive odd x, and b(x)>=5x.
2. Its parity itinerary is exactly fair Haar Bernoulli at every finite depth.
3. T is not Haar preserving, even modulo 8.
4. Every positive integer orbit is unbounded, unconditionally. Its odd subsequence grows by at least a factor four per odd return.

In contrast to a finite two-sheet lift of ordinary Collatz, this model has countably infinite physical growth along each positive trajectory and does not rely on Collatz to decide its fate.

## Construction

For a 2-adic word t with bits t_i, let D(t)=sum_i t_(2i) 2^i, and let C(t)=-1-D(t) be the bitwise complemented decimation. Decimation and its complement are Haar preserving as maps to Z_2. They are continuous. Define Q(0)=0 and for x=2^v(1+2t) nonzero put
Q(x)=2^v(1+2C(t)).
Thus Q preserves valuation (and parity), commutes with doubling, and is Haar preserving because the first-one position is unchanged and the remaining Haar bits are projected to fair independent bits. Continuity at zero follows from valuation preservation. On a positive integer t, D(t) is a nonnegative finite integer and C(t) is eventually-one, hence a strictly negative ordinary integer.

Let I(a,b) interleave bits of a into the even positions and b into the odd positions. It is continuous and satisfies D(I(a,b))=a. For an odd x write x=1+2t and put u=C(t). If u=0 set T(x)=0. If u≠0 write u=2^v(1+2w) and put
T(x)=2^v(1+2I(-1-w,x)).
For even x, set T(x)=x/2. On each nonzero u stratum continuity is immediate; at u=0 the output tends to zero as its valuation tends to infinity. The odd offset b(x)=2T(x)-3x is continuous and odd.

## Exact observation versus physical growth

Q(T(x)) is precisely floor(Q(x)/2) for even x, and (Q(x)-1)/2 for odd x: in the second case C(I(-1-w,x))=-1-(-1-w)=w, so Q(T(x))=u. This is the binary right shift S on Z_2, Q T=S Q. Since Q preserves parity, every recorded bit of T^j(x) is the j-th bit of Q(x). Consequently every L-bit itinerary has Haar probability 2^(-L), exactly.

For positive odd x, u is a negative ordinary integer and never zero. Its w is a negative integer, so -1-w>=0 and I(-1-w,x) is a positive ordinary integer. In its hidden positions it contains the bits x_i at weights 2^(2i+1). Therefore
T(x)/2^v = 1+2I(-1-w,x) >= 1+4 sum_i x_i 4^i >= 1+4x.
The exact odd return is this number: the v halving steps are literal. Thus every positive orbit eventually has infinitely many odd returns, growing geometrically. Also b(x)>=8x-3x=5x, so all its physical offsets are positive ordinary integers. They are unbounded, and the 2-adic continuous offset is not a finite integer-valued function on all of Z_2.

For non-Haar invariance, if an odd input gives v=0, its resulting odd value is 1+2I(-1-w,x). Its bit in position 2 is x_0=1. Hence the odd branch never produces a residue 1 mod8; for v>0 it is even, and u=0 gives zero. The even branch gives uniform T(x)=x/2 conditionally, so mu(T^(-1)(1 mod8))=1/16 instead of 1/8.

## Exact integer replay

The following 16,383 positive inputs verify the literal semiconjugacy and growth, not just residue surrogates.
```js
function v2(x){let v=0;while(x%2n===0n){x/=2n;v++}return v}
function D(x){let y=0n,k=0n;while(x){if(x&1n)y|=1n<<k;x>>=2n;k++}return y}
function Q(x){if(!x)return 0n;let v=v2(x),t=((x>>BigInt(v))-1n)/2n;return (1n+2n*(~D(t)))<<BigInt(v)}
function I(a,b){let y=0n,i=0n;while(a||b){y|=(a&1n)<<(2n*i);y|=(b&1n)<<(2n*i+1n);a>>=1n;b>>=1n;i++}return y}
function T(x){if(!(x&1n))return x/2n;let u=~D((x-1n)/2n),v=v2(u),w=((u>>BigInt(v))-1n)/2n;return (1n+2n*I(~w,x))<<BigInt(v)}
for(let x=1n;x<=16383n;x++){let y=T(x);if(Q(y)!==(Q(x)>>1n))throw Error("semiconjugacy");if(x%2n&&((y>>BigInt(v2(y)))<4n*x||2n*y-3n*x<5n*x))throw Error("growth")}
```

Examples: 1->5, 3->42, 5->69, 7->170, 9->263. The factor Q of each positive integer is a negative ordinary integer and its right-shift orbit eventually stays at -1. This doesn't contradict fair Haar parities: all positive integers form a null set, mapped into a null set by this specially chosen observer. The construction has no bounded-precision loss assumption and violates the fixed finite offset bound.

Three archive routes to the same mechanism await separate source checks: binary digit memory, negative rational shadow versus physical integer, and carry interleaving. The exact proof uses no external computation or unverified Collatz claim.
