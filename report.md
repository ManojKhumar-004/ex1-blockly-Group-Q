# Test Report

**✅ All tests passed** &nbsp;·&nbsp; 20/20 passing &nbsp;·&nbsp; 2026-06-07 21:27 UTC

## `tests/generator.test.ts`

### Step 1 – Block Definitions

- ✅ rbac_role block exists and has a ROLE dropdown field
- ✅ rbac_role ROLE dropdown includes GENERALMANAGER, CARSALESMAN, and CUSTOMER
- ✅ rbac_resource block exists and has a RES dropdown field
- ✅ rbac_resource RES dropdown includes VEHICLETITLES, SHOWROOMINVENTORY, and BROCHURES
- ✅ rbac_rule block exists with EFFECT, ACTION fields and RESOURCES input
- ✅ rbac_rule EFFECT accepts ALLOW and DENY; ACTION accepts Discount, Sell, TestDrive
- ✅ rbac_policy block exists with NAME field and ROLES, RULES statement inputs
### Step 2 – Per-Block Code Generation

- ✅ rbac_role generates a quoted string for the selected role
- ✅ rbac_resource generates a quoted string for the selected resource
- ✅ rbac_rule with ALLOW generates return "Allow" and references the ACTION
- ✅ rbac_rule with DENY generates return "Deny"
- ✅ rbac_policy generates a named function with the correct signature
### Step 3 – Full Policy Generation

- ✅ generates a function named AutomotiveDealership from the fixture workspace
- ✅ generated code includes a role membership guard with GENERALMANAGER
- ✅ generated code includes an action+resource conditional for DISCOUNT on VEHICLETITLES
- ✅ generated code has a default return "Deny" at the end
### Step 4 – Policy Evaluation Correctness

- ✅ AutomotiveDealership: GENERALMANAGER DISCOUNT VEHICLETITLES → Allow
- ✅ AutomotiveDealership: CARSALESMAN DISCOUNT VEHICLETITLES → Deny (role not listed)
- ✅ AutomotiveDealership: GENERALMANAGER SELL VEHICLETITLES → Deny (action not covered)
- ✅ AutomotiveDealership: GENERALMANAGER DISCOUNT SHOWROOMINVENTORY → Deny (resource not covered)

---

> 🎉 All tests pass! Your implementation is complete.
