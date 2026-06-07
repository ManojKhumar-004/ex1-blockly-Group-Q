import * as Blockly from 'blockly';

import { javascriptGenerator } from 'blockly/javascript';

export const generator = javascriptGenerator;

generator.INDENT = '  ';

/*
 * ROLE
 */
generator.forBlock['rbac_role'] = function (
  block: Blockly.Block
): string {

  const role = block.getFieldValue('ROLE');

  return `"${role}"\n`;
};

/*
 * RESOURCE
 */
generator.forBlock['rbac_resource'] = function (
  block: Blockly.Block
): string {

  const resource = block.getFieldValue('RES');

  return `"${resource}"\n`;
};

/*
 * RULE
 */
generator.forBlock['rbac_rule'] = function (
  block: Blockly.Block,
  generator
): string {

  const effect =
    block.getFieldValue('EFFECT') === 'ALLOW'
      ? 'Allow'
      : 'Deny';

  const action = block.getFieldValue('ACTION');

  const resourcesCode =
    generator.statementToCode(block, 'RESOURCES');

  const resources = resourcesCode
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join(', ');

  return `
if (action === "${action}" && [${resources}].includes(resource))
  return "${effect}";
`;
};

/*
 * POLICY
 */
generator.forBlock['rbac_policy'] = function (
  block: Blockly.Block,
  generator
): string {

  const name = block.getFieldValue('NAME');

  const rolesCode =
    generator.statementToCode(block, 'ROLES');

  const roles = rolesCode
    .split('\n')
    .filter(line => line.trim().length > 0)
    .join(', ');

  const rulesCode =
    generator.statementToCode(block, 'RULES');

  return `
function ${name}(role, action, resource) {

  if (![${roles}].includes(role))
    return "Deny";

  ${rulesCode}

  return "Deny";
}
`;
};