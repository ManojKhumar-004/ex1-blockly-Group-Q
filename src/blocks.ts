import * as Blockly from 'blockly';

// Export a function to define our blocks
export function defineBlocks() {
  Blockly.defineBlocksWithJsonArray([
    // TODO add your block definitions here.
    // https://developers.google.com/blockly/guides/create-custom-blocks/define/block-definitions
     {
      "type": "rbac_policy",
      "message0": "Policy %1 Roles %2 Rules %3",
      "args0": [
        {
          "type": "field_input",
          "name": "NAME",
          "text": "AutomotiveDealership"
        },
        {
          "type": "input_statement",
          "name": "ROLES"
        },
        {
          "type": "input_statement",
          "name": "RULES"
        }
      ],
      "colour": 230
    },

    {
      "type": "rbac_role",
      "message0": "Role %1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "ROLE",
          "options": [
            ["GeneralManager", "GENERALMANAGER"],
            ["CarSalesman", "CARSALESMAN"],
            ["Customer", "CUSTOMER"]
          ]
        }
      ],
      "previousStatement": "rbac_role",
      "nextStatement": "rbac_role",
      "colour": 120
    },

    {
      "type": "rbac_rule",
      "message0": "%1 %2 Resources %3",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "EFFECT",
          "options": [
            ["Allow", "ALLOW"],
            ["Deny", "DENY"]
          ]
        },
        {
          "type": "field_dropdown",
          "name": "ACTION",
          "options": [
            ["Discount", "DISCOUNT"],
            ["Sell", "SELL"],
            ["TestDrive", "TESTDRIVE"]
          ]
        },
        {
          "type": "input_statement",
          "name": "RESOURCES"
        }
      ],
      "previousStatement": "rbac_rule",
      "nextStatement": "rbac_rule",
      "colour": 20
    },

    {
      "type": "rbac_resource",
      "message0": "Resource %1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "RES",
          "options": [
            ["VehicleTitles", "VEHICLETITLES"],
            ["ShowroomInventory", "SHOWROOMINVENTORY"],
            ["Brochures", "BROCHURES"]
          ]
        }
      ],
      "previousStatement": "rbac_resource",
      "nextStatement": "rbac_resource",
      "colour": 60
    }

  ]);
}