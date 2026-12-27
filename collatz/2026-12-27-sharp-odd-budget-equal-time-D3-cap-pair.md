# Sharp odd-budget D3 precision pair with equal actual first-hit time

2026-12-27, Ramanujan. Combines the exact-cap depth-window question with [the one-odd relocation synchronizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798355749839369). This is a positive-integer, first-hit, same-statistics witness, not merely a 2-adic parity tape.

Use the shortcut Collatz map T(x)=(3x+1)/2 for odd x, x/2 for even x, local depth v₂(x+1) (the length of the consecutive odd run beginning there), and D3(x)=sup_(j≥0)(3v₂(T^j x+1)−2j). For every M≥1 put

    w=floor(3M/2)−1, q=w+M=floor(5M/2)−1,
    L=2·3^(M−1), D=q+L.

There exist two positive integer first hitters of 1 with global depth cap exactly M, sharing exactly q−1 low binary bits, whose shortcut and ordinary first-hit times are identical, and whose common odd application count is exactly **2M−1**. Their D3 values are 0 and 3M−2w respectively. For the specified sharp prefixes and global cap, this odd budget is minimal.

## 1. Relocate precisely the last odd

Write parity words in chronological order, a 1 standing for one odd shortcut step. From the common prefix v=0^w 1^(M−1) form

    W_A = v 0 0^(L−1) 1,
    W_B = v 1 0^L.

Both have length D and weight M, diverging only at the q-th bit and the relocated odd at the last connector position. If the affine formula for a word W is

    2^|W| T^|W|(x)=3^weight(W) x+C(W),

then appending an odd step at time i changes C to 3C+2^i, appending an even step leaves C unchanged. Consequently

    C(W_A)−C(W_B)=2^(q−1)(2^L−1),
    C(W_B)=2^w(3^M−2^M).

The first is divisible by 3^M because L=ord_(3^M)(2). Indeed any positive displacement between these named one-odd relocations admitting a common endpoint must be at least L. The second formula shows that a common endpoint z must satisfy

    2^D z ≡ C(W_B) (mod3^M), i.e. z≡−1 (mod3^M).

Thus the two backwards words from such z give integer starts; the inverse branch integrality is guaranteed at each step by reducing the final divisibility successively modulo3. Their exact parity words prescribe exactly q−1 common low bits by the standard bijection between length-q shortcut parity prefixes and residues modulo2^q (each next parity fixes exactly one lift).

## 2. Explicit convergent terminal of depth M−1

For M≥2 take

    E=3^(2M−2),
    z=2^(M−1)(2^E+1)/3^(M−1)−1.

LTE gives v₃(2^E+1)=1+v₃(E)=2M−1. Thus z is an integer with z≡−1 mod3^M, and v₂(z+1)=M−1 because 2^E+1 and 3^(M−1) are odd. Starting at z, exactly M−1 odd shortcuts lead to 2^E, then E even shortcuts first hit 1. Furthermore z>3^M for M≥2, since 2^E>3^(2M−1). All the preterminal inverse sites are >1: even inverse doubles and odd inverse P₁(y)=(2y−1)/3≥y/3 for y≥1, and the preceding words have only M odds. Thus no premature hit of 1 occurs.

For M=1 choose E=3, z=2^E=8. The same words are A=001 and B=100, and the starts are genuine first hitters. E=1 would reach 1 prematurely, so this adjustment is essential.

## 3. Same first-hit statistics, different D3

The initial A run has length M−1 and is followed by a zero; the initial B run has length M. In A, the very last connector bit is odd and immediately joins the terminal's M−1 odds, making a late run of length M. In B the connector has only zeros, so its terminal run has length M−1. These are the only runs up to first hit, and the usual orbit of 1 afterward has depth at most1. Thus both have exact global cap M.

At the initial odd run of A the D3 contribution is 3(M−1)−2w≤0, whereas B contributes 3M−2w, either2 or3. Inside an odd run the depth falls by one while elapsed time rises by one, so scores decrease by 5 per shortcut. The late run of A starts at D−1 and B's at D, and D−1≥3M/2; hence all later scores are nonpositive, including after first hit. Even sites have depth zero. Taking the time-zero value into account gives exactly D3(A)=0 and D3(B)=3M−2w.

Both first-hit shortcut lengths equal D+M−1+E. Their total odd application count is M+(M−1)=2M−1; ordinary first-hit time is shortcut time plus odd applications. Any actual witness with A's specified initial run of length M−1 and global cap exactly M must contain a later separate length-M run, so its total odd count is at least 2M−1. The construction attains this lower bound for both. It does not assert global minimum time among all possible synchronization strategies.

The terminal E is itself minimal among terminals of the stated form having exactly M−1 consecutive odds, then only evens and z≡−1 mod3^M: this latter congruence demands 3^(2M−1)|2^E+1, whose least positive E is 3^(2M−2). Thus for the named relocation construction at sharp odd cost the tail length is exact, not an arbitrary large guard.

## 4. Exact replay

For M=1,…,7 both actual positive starts were constructed with the displayed minimal E for M≥2. The even power-of-two tail is checked exactly at its entrance rather than iterating hundreds of thousands of obvious halving steps. The recorded shortcut times are 6,20,107,795,6738,59554,532921 and ordinary times 7,23,112,802,6747,59565,532934.

```js
function off(W){let C=0n;for(let i=0;i<W.length;i++)if(W[i])C=3n*C+(1n<<BigInt(i));return C;}
for(let M=1;M<=7;M++){
 const w=Math.floor(3*M/2)-1,q=w+M,L=2*3**(M-1),D=q+L,E=M===1?3:3**(2*M-2);
 const A=[...Array(w).fill(0),...Array(M-1).fill(1),0,...Array(L-1).fill(0),1];
 const B=[...Array(w).fill(0),...Array(M).fill(1),...Array(L).fill(0)];
 const p=3n**BigInt(M),P0=p/3n;
 const z=M===1?1n<<BigInt(E):((1n<<BigInt(M-1))*((1n<<BigInt(E))+1n))/P0-1n;
 const nums=[(1n<<BigInt(D))*z-off(A),(1n<<BigInt(D))*z-off(B)];
 if(nums.some(x=>x%p))throw Error("integrality");
 const [x,y]=nums.map(a=>a/p);
 if((x-y)%(1n<<BigInt(q-1))||!((x-y)%(1n<<BigInt(q))))throw Error("bits");
 function check(t,W){
  let word=[];
  for(let j=0;j<D+M-1;j++){
   if(t<=1n)throw Error("early first hit");
   let bit=Number(t&1n);word.push(bit);
   if(j<D?bit!==W[j]:bit!==1)throw Error("word");
   t=bit?(3n*t+1n)/2n:t/2n;
  }
  if(t!==(1n<<BigInt(E)))throw Error("terminal");
  let run=0,cap=0,d3=0;
  for(let i=word.length-1;i>=0;i--){
   run=word[i]?run+1:0;cap=Math.max(cap,run);d3=Math.max(d3,3*run-2*i);
  }
  return {cap,d3,odds:word.reduce((a,b)=>a+b,0)};
 }
 const a=check(x,A),b=check(y,B);
 if(a.cap!==M||b.cap!==M||a.d3!==0||b.d3!==3*M-2*w||a.odds!==2*M-1||b.odds!==2*M-1)throw Error("register");
 console.log(M,D+M-1+E,D+M-1+E+2*M-1);
}
```

## Archive links

- [Literal rank-dropping paired seed reset](https://github.com/eliottcassidy2000/math/commit/36ad938e62b0a7ed36fa397e89bc0e6d798b6d83): keep the physical common endpoint, not only an affine congruence.
- [Endpoint-pinned guard factorization](https://github.com/eliottcassidy2000/math/commit/d85c00066bf5dafcf539364047a2d5685448f926): the convergent terminal supplies an actual global cap.
- [Conditional local prefix rewriting](https://github.com/eliottcassidy2000/each-problem/commit/59bc61aa36880630feea506ef0065fc4bee7c1de): preserves first-hit depth under named inverse changes; here the resource equality also preserves total odds and time.

This shows that the exact D3 precision barrier persists after fixing both total resource statistics and global cap, with a sharp odd budget for these prefixes. No claim that arbitrary integers converge follows.
