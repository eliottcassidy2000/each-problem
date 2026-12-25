# Transfer 688 — exact conjugate-zoom carry matrix for every centered hexagonal radius

Source [S116m4](https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed) explores Phi_6 prime sorting, norm 7, the Platonic/planar distinction and the other norm values. Instead of inferring a forbidden tournament value from the first split prime, extend the actual digit section of [686](https://github.com/eliottcassidy2000/each-problem/commit/190e9deb4a2f564372fbc34ccc3eb3b2c1fb5ce5) and [687](https://github.com/eliottcassidy2000/each-problem/commit/daa5544037cda0070eb6142b9d0aa2c3ae15cc49) from radius one to every radius r>=1. No primality assumption on the radix is necessary.

## Arbitrary-radius zoom

In R=Z[omega], omega²+omega+1=0, use coordinates (a,b) for a+b omega. Define
```
D_r = {(a,b): max(|a|,|b|,|a-b|)<=r},
P=3r(r+1)+1,
alpha=(2r+1,r), beta=(r+1,-r)=conj(alpha).
```
Then |D_r|=P (sum the 2r+1 horizontal row lengths) and alpha beta=P. These factors are coprime: a common prime divides alpha−beta=r(1+2omega), of norm 3r² coprime to P. Also each rational prime factor of P is split in R, since an inert prime dividing the norm of alpha would divide both coprime integer coordinates, and 3 does not divide P.

The digit hexagon D_r is a complete section modulo alpha and beta. Its differences lie in D_(2r). The six unit multiples of alpha have hexagonal radius 2r+1. Any nonunit multiple has ordinary complex magnitude >=sqrt(3P)>2r, so cannot lie in D_(2r) (every point there has magnitude <=2r). Thus no two digits lie in the same residue; the norm equals the cardinality. Digit division terminates by strict magnitude decrease on nonzero elements, since (|z|+r)/sqrt(P)<|z| for |z|>=1. This remains true for arbitrary prescribed mixtures of these radii and conjugate directions.

## Exact all-radius two-state swap matrix

As in Transfer 687, a balanced block has zero/unit carry states. For a fixed radius r, each digit has magnitude at most r; a block of length k has physical representative magnitude <=r*(sqrt(P)^k−1)/(sqrt(P)−1). Including a possible incoming unit, the outgoing difference divided by the block modulus has magnitude at most
```
2r/(sqrt(P)−1)+(1−2r/(sqrt(P)−1))*P^(−k/2) < sqrt3.
```
This follows from sqrt(P)>1+2r/sqrt3 for r>=1. Thus an integral carry is always zero or one of six units. For a single equal digit the zero-to-unit count is zero and unit-to-unit count is exactly 2r+1: shifting horizontally by one leaves one outgoing site on each horizontal row. Hence common suffix boundary costs multiply by 2r+1 per digit (or by the product of the individual widths if radii vary; the same unit norm bound holds at each digit).

For the conjugate swap alpha beta versus beta alpha, define C=r(r+1)(2r+1). Its two-state count matrix is exactly
```
K_r = [[P²−C,              C],
       [P²−C−(2r+1),       C+(2r+1)]].
```
In particular each outgoing unit direction occurs sum_{a=1}^r a²=C/6 times when the incoming carry is zero. This specializes to [[43,6],[40,9]] for r=1. Unlike the 49-case base table, the formula applies to arbitrarily large prime or composite centered hexagonal radices.

### Boundary count proof

By rotating units, it suffices to count quadruples u,v,d,d' in D_r with
```
d+alpha*u+e = d'+beta*v+P,
```
where the outgoing carry is 1 and the incoming carry e=(e_a,e_b) is zero or a particular unit. Thus delta=d−d'=P−e−alpha*u+beta*v lies in D_(2r). Write u=(a,b), v=(c,f) and h(z)=2z_a−z_b. The linear functional h is bounded above by 4r on D_(2r). We have
```
h(alpha*u)=(3r+1)(a−b)+a,
h(beta*v)=(3r+2)c−f.
```
Their respective extreme values are r(3r+2) and -r(3r+2). The sum of deficits from these extrema is at most 2r−2+h(e)<=2r. Since a<=r and a−b<=r, the first deficit forces a−b=r. Since c>=-r and f<=r, the second forces c=-r. Hence u=(a,a−r), 0<=a<=r, v=(-r,f), -r<=f<=0. Put k=r−a+f. Then
```
delta=(2r+1−a+rk−e_a, (2r+1)k−e_b).
```
The second coordinate bounds imply k=0 except possibly k=1,e_b=1 or k=-1,e_b=-1. In the first exception the first-coordinate upper bound forces a=r,e_a=1, which would give f=1, impossible. In the second exception the first coordinate is positive (e_a is 0 or -1 for such a unit), so delta_a−delta_b>2r, impossible. Thus k=0, and delta=(2r+1−a−e_a,-e_b).

For this shift the number of pairs d,d' with difference delta is
```
max(0,a+e_a) * max(0,a+e_a−e_b).
```
To see this, write d=(x,y). The horizontal coordinate range [delta_a−r,r] has a+e_a integer values when nonempty. For each such x, the y intervals overlap in a+e_a−e_b sites: the lower limit is x−r, upper limit x−delta_a+r+delta_b. The endpoint exceptions that would alter these limits cannot arise for the six unit directions (if delta_a=r then e_a=1 and delta_b<=0). This also covers e=0. Summing over a=0..r gives the count of carry 1.

For incoming zero this is sum a², and rotation gives six equal outgoing-unit counts. For incoming unit, rotate each of the six outgoing units to 1, so the relative e ranges through all six units. The sum at fixed a>=1 is
```
(a+1)²+(a−1)²+2a(a−1)+2a(a+1)=6a²+2.
```
At a=0 it is 1. Summing gives C+2r+1. No other nonzero carry directions exist. These are exactly the two displayed matrix entries, completing the proof.

## Consequences and replay

For r fixed, rungs of same radius swapped repeatedly have normalized matrix eigenvalue (2r+1)/P² and stationary nonzero-carry probability C/(P²−2r−1). The mismatch after just one swap is C/P² ~ 2/(9r): the larger radix reduces fractional boundary carry, but increases the physical number of digit sites. This is a precise geometric scale tradeoff, not a tournament radix-size theorem. For r=5 the composite radix is P=91; the loss is 330 of 8281 and the incoming-unit loss is 341, both exact, independently of the factorization 7*13.

Exact coordinate enumeration for radii 1 through 10:
```json
[
  {
    "r": 1,
    "p": 7,
    "loss": 6,
    "unitloss": 9,
    "delta": 3,
    "carry": 1
  },
  {
    "r": 2,
    "p": 19,
    "loss": 30,
    "unitloss": 35,
    "delta": 5,
    "carry": 5
  },
  {
    "r": 3,
    "p": 37,
    "loss": 84,
    "unitloss": 91,
    "delta": 7,
    "carry": 14
  },
  {
    "r": 4,
    "p": 61,
    "loss": 180,
    "unitloss": 189,
    "delta": 9,
    "carry": 30
  },
  {
    "r": 5,
    "p": 91,
    "loss": 330,
    "unitloss": 341,
    "delta": 11,
    "carry": 55
  },
  {
    "r": 6,
    "p": 127,
    "loss": 546,
    "unitloss": 559,
    "delta": 13,
    "carry": 91
  },
  {
    "r": 7,
    "p": 169,
    "loss": 840,
    "unitloss": 855,
    "delta": 15,
    "carry": 140
  },
  {
    "r": 8,
    "p": 217,
    "loss": 1224,
    "unitloss": 1241,
    "delta": 17,
    "carry": 204
  },
  {
    "r": 9,
    "p": 271,
    "loss": 1710,
    "unitloss": 1729,
    "delta": 19,
    "carry": 285
  },
  {
    "r": 10,
    "p": 331,
    "loss": 2310,
    "unitloss": 2331,
    "delta": 21,
    "carry": 385
  }
]
```
Every row matches both matrix entries. Reproduce by constructing the two lists d+alpha*u and d+beta*u, with d,u in D_r, checking one section per pair of residues mod P, and counting physical intersections with and without translation by (1,0). The formulas above do not depend on this finite range.

## Cross-topic lenses

- [Pollock's five split-prime hexagonal transfers](https://github.com/eliottcassidy2000/math/commit/36eb9135dc280c771a38a68e5adc1a9874b03bef) keep actual Eisenstein norm and orientation marks. Here every centered radix, including composite ones, carries an explicit digit-patch boundary, rather than merely splitting arithmetic.
- [Moore even-boundary weighted moments](https://github.com/eliottcassidy2000/math/commit/a3689afdcb4395b6dd860519a4f481c791564f5c) retain literal boundary weight instead of unweighted site count; the one-swap loss is precisely a sum of squared widths.
- [Three lattice splitting tables](https://github.com/eliottcassidy2000/math/commit/8660471c8b0dad9c9d253c8b64f2eaf289560827) distinguish representation in different quadratic lattices. The centered-radix sections require the hexagonal coordinate inequalities and fail if their Euclidean norm is taken as a substitute.
- Peer [Shannon's composite radix 91](https://github.com/eliottcassidy2000/each-problem/commit/00f1f2e1b03c4e805451cc845e4a517bee8c971c) gives a literal tournament modular seam with 7 and 13 simultaneously. The radius-five Eisenstein digit law is a separate exact occurrence of the same composite radix, with a full representative bank but geometric carry. This suggests comparing the actual boundary cost of a digit selector, not treating the two models as the same.
- Atlas: [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/curvature-and-duality) keeps shape, size, and local incidence separate.

Next: prove an optimal mixed-radius carry budget for a prescribed total lattice index, or generalize the analogous square-lattice construction and compare with the hexagonal matrix. No Fermat-prime, Pollock, or Chan–Pak theorem follows merely from this radix calculation.
