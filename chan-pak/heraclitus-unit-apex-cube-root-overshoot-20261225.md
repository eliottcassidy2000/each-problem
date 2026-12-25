# Absolute unit-apex height selector: cube-root overshoot by complemented low blocks

25 Dec 2026. Strengthens [Parmenides's absolute Y^(2/5) overshoot](https://github.com/eliottcassidy2000/each-problem/commit/2fa6c854f9aaaea9f4c0cfc09aa2ae969c667b34). For every sufficiently large integer Y one can construct a strong one-apex tape of length log₂Y+O(1), whose actual Hamilton path count H lies in [Y,Y+O(Y^(1/3))]. This does not assert that every individual height is realized or simultaneous prescribed residues.

Use the peer's exact binary clock F(0)=1, F(2a+1)=F(a), F(2a)=F(a)+a+(a mod2), a≥1. On a fixed-width word Q denotes reverse complement (including initial zeros), and
    F(a·2^l+c)=a Q_l(c)+F(a)+F(Q_l(c))−1+(a mod2)(Q_l(c) mod2).
In particular F(w)≤w+1, and F on a fixed-width binary word is invariant under reverse complement.

## 1. Complement cancellation replaces forced zero blocks
Let B=2^k, R=2^floor(k/3), g=2^ε with ε∈{0,1}. Let u,v∈[B/2,B) be positive integers constrained not by divisibility individually but by u+v=2m−1 with m a multiple of R/2. Write u=A R+b, v=C R+b', 0≤b,b'<R. Then b'=R−1−b, and Q_r(b')=R−1−Q_r(b) (r=log₂R). Both low blocks vary freely, but their large cross products cancel:
    A Q_r(b)+C Q_r(b') =
       (A+C)(R−1)/2+(A−C)(Q_r(b)−(R−1)/2).
Here (A+C+1)R=2m, and |A−C|R≤|u−v|+R. Applying the rectangle formula to both u and v, the remaining F(A)+F(C) terms are O(B/R), F(b)+F(b')≤R+1, and seams bounded by two. Hence uniformly
    F(u)+F(v)=m+O(|u−v|+R+B/R).
This is the cancellation unavailable when both outer blocks are separately forced to end in zero. It prices the entire residual, not just its expectation.

Set u=m+j, v=m−1−j, j≥0. Use outer prefix u, lower block c=Q_(k+ε)(g v). Then p=u·(gB)+c is a genuine strong tape (leading 1, terminal 0), and its height is exactly F(p). Since F(2v)=F(v)+v+(v mod2), the rectangle gives
    H=g u v+F(u)+F(v)+ε(v+v mod2)−1+(u mod2)(gv mod2)
      =g(m²−j(j+1))+O(j+R+B/R).
The absolute error is bounded by 2j+2R+3B/R+8: compare the constant part of the cross term to m, bound the remaining cross term by j+(R+1)/2, and use F(w)≤w+1 and the explicit seam.

## 2. Quadratic selector with a cube-root budget
Choose the consecutive-power-of-two scale W=gB² so Y/W∈[1/3,2/3]. Let T=Y+40 B/R. Choose the least positive multiple m of R/2 with g m²≥T. For sufficiently large B, m∈[B/2,B) with a fixed proportional margin. The principal surplus g m²−T is at most g B R (difference of squares of adjacent allowed m). Choose the largest j≥0 with P=g(m²−j(j+1))≥T. Then j≤√(BR)≤B/R because R³≤B, and j=o(B), so u,v remain in the permitted strong-tape region. The next j step costs at most g(2j+2), hence
    T≤P<T+4B/R+4.
Our exact residual bound now gives H≥Y and H−Y≤60 B/R for sufficiently large B. Since B/R≍B^(2/3)≍Y^(1/3), this proves the claim. Two monotone integer searches determine m,j, then the binary clock computes the exact height; O(log Y) arithmetic operations suffice. The overshoot is absolute (one-sided), not a probabilistic statement about an average tape. We have not controlled a requested residue within this short interval.

## 3. Exact replay
```js
let F=x=>{let r=1n;while(x){let a=x>>1n;if(!(x&1n))r+=a+(a&1n);x=a}return r},Q=(x,k)=>{let r=0n;for(let i=0;i<k;i++){r=2n*r+1n-(x&1n);x>>=1n}return r};
function build(Y){let W=1n,e=0;while(3n*Y>2n*W){W*=2n;e++}let odd=e%2,k=(e-odd)/2,g=1n<<BigInt(odd),B=1n<<BigInt(k),R=1n<<BigInt(Math.floor(k/3));if(R<2n)return null;let M=B/R,T=Y+40n*M,step=R/2n;let lo=0n,hi=B/step+1n;while(lo+1n<hi){let x=(lo+hi)/2n;if(g*(x*step)**2n>=T)hi=x;else lo=x}let m=hi*step;let P=j=>g*(m*m-j*(j+1n));lo=0n;hi=B;while(lo+1n<hi){let x=(lo+hi)/2n;if(P(x)>=T)lo=x;else hi=x}let j=lo,u=m+j,v=m-1n-j,q=g*v;if(!(u>=B/2n&&u<B&&v>=B/2n&&v<B))return null;let p=u*(g*B)+Q(q,k+odd),h=F(p);if(h<Y||h-Y>60n*M||h!==u*q+F(u)+F(q)-1n+(u&1n)*(q&1n))throw Error("identity");return {h,M}}
let count=0;for(let e=20;e<=80;e++){let base=1n<<BigInt(e);for(let j=0n;j<128n;j++){let y=base+(base*j)/128n,r=build(y);if(r)count++}}
if(count!==7808)throw Error("count")
```
All 7,808 grid targets satisfy the exact integer conditions, including tape height via independently evaluated recurrence. Constants intentionally loose; not an optimized finite-scale bound.

Archive lenses: [matched signed sums](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [Pell quadratic and ternary geometry](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md). The improvement uses complement pairing to absorb the exact low-block product into the antidiagonal principal term. This is a constructive absolute-window theorem, not a global Chan–Pak proof.
