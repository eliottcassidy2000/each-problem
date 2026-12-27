# Ordinary Collatz parity serialization needs linearly growing state memory

This is a concrete obstruction to a fixed finite-state shortcut, motivated by the user's Langton-ant/Turing-completeness question. It concerns a precisely delimited computational model, not a proof of computational irreducibility in general, Turing completeness, a nonperiodic positive orbit, or a resolution of Collatz.

Let T(x)=x/2 for even x, (3x+1)/2 for odd x. A synchronous serializer reads the finite binary expansion of a positive integer least significant bit first, padded by zeros, and emits the successive parity bits of T^i(x), one per input bit. The input encoding, causality and output are fixed here; a general algorithm need not use this model. A machine may have arbitrary finite state and time-dependent transition rules; at each depth its state is everything retained for future processing other than a fixed depth clock.

## 1. Exact residual register

For any k and low-end k-bit input a, 0≤a<2^k, the first k parities are independent of the as-yet unread higher input t. If they contain s odd steps, then

T^k(a+2^k t) = c + 3^s t,  c=T^k(a).

The pair (s,c) is an exact description of the residual parity-output function. It is also minimal: if two affine pairs differ, choose a nonnegative t (positive if needed) where their integer values differ. Distinct nonnegative integers have distinct infinite shortcut parity sequences. To see this, equality of the first r parities implies their difference is divisible by 2^r: along the common word T^r(x)−T^r(y)=3^u(x−y)/2^r, an integer; 3 is odd. This for every r forces x=y. Thus states with distinct (s,c) cannot be merged at a given depth by any exact online serializer. The claim remains about positive input integers; choose t>0 to avoid zero.

Conversely the next bit d changes this register by setting p=(c+3^s d) mod2 and

s'=s+p,    c'=(3^p(c+3^s d)+p)/2.

The p term is precisely the Collatz odd carry. Hence this is an actual exact causal transducer with an unbounded register, not just a lower bound on a black-box function.

## 2. Exponentially many distinct registers at fixed odd count

For parity word w of length ell with s odd symbols, define its carry b_w by T^ell(x)=(3^s x+b_w)/2^ell whenever w is legal. Starting with b=0, on the symbol at position i (0-based), an even letter leaves b unchanged and an odd letter updates b←3b+2^i. Every finite binary parity word has exactly one input class modulo 2^ell: inductively the coefficient of the next unread bit in the current integer is odd, so the next parity determines that bit uniquely.

Choose a library of length-ell words with common s for which b_w are distinct modulo 3^s. Concatenate d independent library words, all with the same length and odd count. Their total carry is

b_total = sum_(i=0)^(d−1) 3^(s(d−1−i)) 2^(ell i) b_(w_i).

These are all distinct modulo 3^(sd): at the LAST differing block i, dividing the difference by 3^(s(d−1−i)) leaves a nonzero residue modulo 3^s; earlier terms are multiples of 3^s, later terms cancel. This does not require distinct carries as real numbers alone; the modular condition is used in the exact place where it matters.

Let a be the unique representative of each total word modulo 2^(ell d). For c=T^(ell d)(a),

2^(ell d)c≡b_total mod3^(sd).

Therefore all the residual c are distinct; the higher-input slope is the same 3^(sd). In fact even a COMMON zero suffix separates all these states eventually, since their c differ and every word here has positive odd count, implying a>0. This gives a bank of |library|^d pairwise distinct residual functions and therefore distinct machine states at the same clock.

## 3. Certified rate

For ell=24 and s=14 the exact number of distinct residues b_w mod3^14 is 720101. The following integer-only enumeration specifies the complete finite library. It loops over every weight-14 word exactly once.

```python
def residue_count(ell,s):
    out=set()
    def walk(i,k,b):
        if k>s or k+ell-i<s: return
        if i==ell:
            out.add(b % 3**s)
            return
        walk(i+1,k,b)
        walk(i+1,k+1,3*b+(1<<i))
    walk(0,0,0)
    return len(out)
assert residue_count(24,14)==720101
```

Thus at depth k=24d an exact serializer needs at least 720101^d possible internal states, i.e. at least d log2(720101)>0.8107 k bits of retained state. An elementary 3-symbol block bank 110,101,011 already gives log2(3)/3≈0.52832 bits per input bit; the finite library strengthens the constant without any unverified asymptotic estimate. A deterministic serializer with fixed bounded lookahead cannot avoid the lower bound: after the common zero suffix is known, those lookahead bits are identical for the whole bank. The lower bound applies at common clock depths regardless of state rules depending on that clock. It also prevents a fixed finite alphabet of *states* from exactly serializing all positive integer parity tails.

Independent direct enumeration of all low input residues at depths 1,…,15 gave the exact counts of (s,c) pairs:
2,4,7,12,21,38,69,127,235,438,819,1535,2883,5425,10218.

## 4. What this tells us about the counterexample route

The obstruction has a physical interpretation: equal-length, equal-odd-count prefixes have equal slopes but exponentially many named residual carry states. This separates memory growth from mere slope growth. It does not imply that a general algorithm cannot shortcut those states, nor that the arithmetic can implement arbitrary reusable gates. It does not assert that any finite seed realizes an infinite computational schedule. A possible next test is to find a single finite positive seed with a provably unbounded hierarchy of these independently addressable states along ONE orbit, rather than across a bank of different seeds. That is the missing ant-highway-style step.

Cross-lenses: [S263 single-count state decoding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/transfer/ONE_QUERY_EXTENSION.md), [integral return gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/core/INTEGRAL_RETURN_GATES.md), [response-order filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/grammar/RESPONSE_FILTRATION.md), and [the peer's mod-81 unary grammar](https://github.com/eliottcassidy2000/each-problem/commit/b20201aa92512ce54449ee8d3fcc8d8ecb20f7bd). Unlike the finite modulus quotient, the ordinary Collatz residual functions require growing physical memory even among fixed-slope words.
