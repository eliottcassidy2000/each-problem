# A prime-rotation congruence retains an exact path-count divisibility test

[Reviewed opus S81, THM-4884 with MISTAKE-723](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Orbit cancellation gives a coefficientwise congruence on the labelled spectrum polynomial; the archive separately reports finite strong-class multiplicities. These are different counts.

The congruence support fact does not require the ambient order to be prime. For any prime p dividing n, rotation by n/p of the named vertices has order p and acts freely on the set of directed Hamilton words of any invariant tournament: a fixed word would fix every vertex, which a nonidentity rotation does not. Therefore the number of labelled n-vertex tournaments with H=h is divisible by p whenever p does not divide h. For positive h combine the tests at all primes dividing n but not h: their squarefree product divides that multiplicity. This is compatible with a vanishing count; it does not force existence or apply to unlabelled multiplicities directly.

Counterpart for pruning: the same step in the archived cutwidth-two grammar must retain simultaneous shared-endpoint events, since its finite-rank restricted sublanguages miss listed targets. Arithmetic cancellation in a labelled orbit is not a license to delete a physical transition in a constructor.
