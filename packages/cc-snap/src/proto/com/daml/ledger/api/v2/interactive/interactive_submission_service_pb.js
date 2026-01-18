// source: com/daml/ledger/api/v2/interactive/interactive_submission_service.proto
/**
 * @fileoverview
 * @enhanceable
 * @suppress {missingRequire} reports error on implicit type usages.
 * @suppress {messageConventions} JS Compiler reports an error if a variable or
 *     field starts with 'MSG_' and isn't a translatable message.
 * @public
 */
// GENERATED CODE -- DO NOT EDIT!
/* eslint-disable */
// @ts-nocheck

var jspb = require('google-protobuf');
var goog = jspb;
var global = globalThis;

var com_daml_ledger_api_v2_commands_pb = require('../../../../../../com/daml/ledger/api/v2/commands_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_commands_pb);
var com_daml_ledger_api_v2_crypto_pb = require('../../../../../../com/daml/ledger/api/v2/crypto_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_crypto_pb);
var com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb = require('../../../../../../com/daml/ledger/api/v2/interactive/interactive_submission_common_data_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb);
var com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb = require('../../../../../../com/daml/ledger/api/v2/interactive/transaction/v1/interactive_submission_data_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb);
var com_daml_ledger_api_v2_package_reference_pb = require('../../../../../../com/daml/ledger/api/v2/package_reference_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_package_reference_pb);
var com_daml_ledger_api_v2_transaction_pb = require('../../../../../../com/daml/ledger/api/v2/transaction_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_transaction_pb);
var com_daml_ledger_api_v2_transaction_filter_pb = require('../../../../../../com/daml/ledger/api/v2/transaction_filter_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_transaction_filter_pb);
var com_daml_ledger_api_v2_value_pb = require('../../../../../../com/daml/ledger/api/v2/value_pb.js');
goog.object.extend(proto, com_daml_ledger_api_v2_value_pb);
var google_protobuf_duration_pb = require('google-protobuf/google/protobuf/duration_pb.js');
goog.object.extend(proto, google_protobuf_duration_pb);
var google_protobuf_timestamp_pb = require('google-protobuf/google/protobuf/timestamp_pb.js');
goog.object.extend(proto, google_protobuf_timestamp_pb);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.CostEstimation', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.CostEstimationHints', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.DamlTransaction', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.VersionedNodeCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.DeduplicationPeriodCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.DeduplicationPeriodCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.DeduplicationPeriodCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.Metadata', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.ContractCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.MinLedgerTime', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.TimeCase', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PackagePreference', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PartySignatures', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.PreparedTransaction', null, global);
goog.exportSymbol('proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures', null, global);
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.CostEstimationHints, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.displayName = 'proto.com.daml.ledger.api.v2.interactive.CostEstimationHints';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.CostEstimation, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.CostEstimation.displayName = 'proto.com.daml.ledger.api.v2.interactive.CostEstimation';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.displayName = 'proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.PartySignatures.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PartySignatures, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PartySignatures.displayName = 'proto.com.daml.ledger.api.v2.interactive.PartySignatures';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.MinLedgerTime, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.displayName = 'proto.com.daml.ledger.api.v2.interactive.MinLedgerTime';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PreparedTransaction, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.displayName = 'proto.com.daml.ledger.api.v2.interactive.PreparedTransaction';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.Metadata = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.Metadata.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.Metadata, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.Metadata.displayName = 'proto.com.daml.ledger.api.v2.interactive.Metadata';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.displayName = 'proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.displayName = 'proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, 500, null, proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.displayName = 'proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.DamlTransaction, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.displayName = 'proto.com.daml.ledger.api.v2.interactive.DamlTransaction';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.displayName = 'proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, 500, null, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.oneofGroups_);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.displayName = 'proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, null, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PackagePreference, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PackagePreference.displayName = 'proto.com.daml.ledger.api.v2.interactive.PackagePreference';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.displayName = 'proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.displayName = 'proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest';
}
/**
 * Generated by JsPbCodeGenerator.
 * @param {Array=} opt_data Optional initial data array, typically from a
 * server response, or constructed directly in Javascript. The array is used
 * in place and becomes part of the constructed object. It is not cloned.
 * If no data is provided, the constructed object will be empty, but still
 * valid.
 * @extends {jspb.Message}
 * @constructor
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse = function(opt_data) {
  jspb.Message.initialize(this, opt_data, 0, -1, proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.repeatedFields_, null);
};
goog.inherits(proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse, jspb.Message);
if (goog.DEBUG && !COMPILED) {
  /**
   * @public
   * @override
   */
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.displayName = 'proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse';
}

/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.repeatedFields_ = [2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.toObject = function(includeInstance, msg) {
  var f, obj = {
disabled: jspb.Message.getBooleanFieldWithDefault(msg, 1, false),
expectedSignaturesList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.CostEstimationHints;
  return proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setDisabled(value);
      break;
    case 2:
      reader.readPackableEnumInto(msg.getExpectedSignaturesList());
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getDisabled();
  if (f) {
    writer.writeBool(
      1,
      f
    );
  }
  f = message.getExpectedSignaturesList();
  if (f.length > 0) {
    writer.writePackedEnum(
      2,
      f
    );
  }
};


/**
 * optional bool disabled = 1;
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.getDisabled = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 1, false));
};


/**
 * @param {boolean} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.setDisabled = function(value) {
  return jspb.Message.setProto3BooleanField(this, 1, value);
};


/**
 * repeated com.daml.ledger.api.v2.SigningAlgorithmSpec expected_signatures = 2;
 * @return {!Array<!proto.com.daml.ledger.api.v2.SigningAlgorithmSpec>}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.getExpectedSignaturesList = function() {
  return /** @type {!Array<!proto.com.daml.ledger.api.v2.SigningAlgorithmSpec>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.SigningAlgorithmSpec>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.setExpectedSignaturesList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.SigningAlgorithmSpec} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.addExpectedSignatures = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.prototype.clearExpectedSignaturesList = function() {
  return this.setExpectedSignaturesList([]);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.CostEstimation.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.toObject = function(includeInstance, msg) {
  var f, obj = {
estimationTimestamp: (f = msg.getEstimationTimestamp()) && google_protobuf_timestamp_pb.Timestamp.toObject(includeInstance, f),
confirmationRequestTrafficCostEstimation: jspb.Message.getFieldWithDefault(msg, 2, 0),
confirmationResponseTrafficCostEstimation: jspb.Message.getFieldWithDefault(msg, 3, 0),
totalTrafficCostEstimation: jspb.Message.getFieldWithDefault(msg, 4, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.CostEstimation;
  return proto.com.daml.ledger.api.v2.interactive.CostEstimation.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_timestamp_pb.Timestamp;
      reader.readMessage(value,google_protobuf_timestamp_pb.Timestamp.deserializeBinaryFromReader);
      msg.setEstimationTimestamp(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setConfirmationRequestTrafficCostEstimation(value);
      break;
    case 3:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setConfirmationResponseTrafficCostEstimation(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setTotalTrafficCostEstimation(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.CostEstimation.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getEstimationTimestamp();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_timestamp_pb.Timestamp.serializeBinaryToWriter
    );
  }
  f = message.getConfirmationRequestTrafficCostEstimation();
  if (f !== 0) {
    writer.writeUint64(
      2,
      f
    );
  }
  f = message.getConfirmationResponseTrafficCostEstimation();
  if (f !== 0) {
    writer.writeUint64(
      3,
      f
    );
  }
  f = message.getTotalTrafficCostEstimation();
  if (f !== 0) {
    writer.writeUint64(
      4,
      f
    );
  }
};


/**
 * optional google.protobuf.Timestamp estimation_timestamp = 1;
 * @return {?proto.google.protobuf.Timestamp}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.getEstimationTimestamp = function() {
  return /** @type{?proto.google.protobuf.Timestamp} */ (
    jspb.Message.getWrapperField(this, google_protobuf_timestamp_pb.Timestamp, 1));
};


/**
 * @param {?proto.google.protobuf.Timestamp|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} returns this
*/
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.setEstimationTimestamp = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.clearEstimationTimestamp = function() {
  return this.setEstimationTimestamp(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.hasEstimationTimestamp = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional uint64 confirmation_request_traffic_cost_estimation = 2;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.getConfirmationRequestTrafficCostEstimation = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.setConfirmationRequestTrafficCostEstimation = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};


/**
 * optional uint64 confirmation_response_traffic_cost_estimation = 3;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.getConfirmationResponseTrafficCostEstimation = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.setConfirmationResponseTrafficCostEstimation = function(value) {
  return jspb.Message.setProto3IntField(this, 3, value);
};


/**
 * optional uint64 total_traffic_cost_estimation = 4;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.getTotalTrafficCostEstimation = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.CostEstimation} returns this
 */
proto.com.daml.ledger.api.v2.interactive.CostEstimation.prototype.setTotalTrafficCostEstimation = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.repeatedFields_ = [3,5,6,7,9,15];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
userId: jspb.Message.getFieldWithDefault(msg, 1, ""),
commandId: jspb.Message.getFieldWithDefault(msg, 2, ""),
commandsList: jspb.Message.toObjectList(msg.getCommandsList(),
    com_daml_ledger_api_v2_commands_pb.Command.toObject, includeInstance),
minLedgerTime: (f = msg.getMinLedgerTime()) && proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject(includeInstance, f),
maxRecordTime: (f = msg.getMaxRecordTime()) && google_protobuf_timestamp_pb.Timestamp.toObject(includeInstance, f),
actAsList: (f = jspb.Message.getRepeatedField(msg, 5)) == null ? undefined : f,
readAsList: (f = jspb.Message.getRepeatedField(msg, 6)) == null ? undefined : f,
disclosedContractsList: jspb.Message.toObjectList(msg.getDisclosedContractsList(),
    com_daml_ledger_api_v2_commands_pb.DisclosedContract.toObject, includeInstance),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 8, ""),
packageIdSelectionPreferenceList: (f = jspb.Message.getRepeatedField(msg, 9)) == null ? undefined : f,
verboseHashing: jspb.Message.getBooleanFieldWithDefault(msg, 10, false),
prefetchContractKeysList: jspb.Message.toObjectList(msg.getPrefetchContractKeysList(),
    com_daml_ledger_api_v2_commands_pb.PrefetchContractKey.toObject, includeInstance),
estimateTrafficCost: (f = msg.getEstimateTrafficCost()) && proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest;
  return proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setUserId(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setCommandId(value);
      break;
    case 3:
      var value = new com_daml_ledger_api_v2_commands_pb.Command;
      reader.readMessage(value,com_daml_ledger_api_v2_commands_pb.Command.deserializeBinaryFromReader);
      msg.addCommands(value);
      break;
    case 4:
      var value = new proto.com.daml.ledger.api.v2.interactive.MinLedgerTime;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader);
      msg.setMinLedgerTime(value);
      break;
    case 11:
      var value = new google_protobuf_timestamp_pb.Timestamp;
      reader.readMessage(value,google_protobuf_timestamp_pb.Timestamp.deserializeBinaryFromReader);
      msg.setMaxRecordTime(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addActAs(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addReadAs(value);
      break;
    case 7:
      var value = new com_daml_ledger_api_v2_commands_pb.DisclosedContract;
      reader.readMessage(value,com_daml_ledger_api_v2_commands_pb.DisclosedContract.deserializeBinaryFromReader);
      msg.addDisclosedContracts(value);
      break;
    case 8:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    case 9:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addPackageIdSelectionPreference(value);
      break;
    case 10:
      var value = /** @type {boolean} */ (reader.readBool());
      msg.setVerboseHashing(value);
      break;
    case 15:
      var value = new com_daml_ledger_api_v2_commands_pb.PrefetchContractKey;
      reader.readMessage(value,com_daml_ledger_api_v2_commands_pb.PrefetchContractKey.deserializeBinaryFromReader);
      msg.addPrefetchContractKeys(value);
      break;
    case 16:
      var value = new proto.com.daml.ledger.api.v2.interactive.CostEstimationHints;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.deserializeBinaryFromReader);
      msg.setEstimateTrafficCost(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getUserId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getCommandId();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getCommandsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      com_daml_ledger_api_v2_commands_pb.Command.serializeBinaryToWriter
    );
  }
  f = message.getMinLedgerTime();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter
    );
  }
  f = message.getMaxRecordTime();
  if (f != null) {
    writer.writeMessage(
      11,
      f,
      google_protobuf_timestamp_pb.Timestamp.serializeBinaryToWriter
    );
  }
  f = message.getActAsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      5,
      f
    );
  }
  f = message.getReadAsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      6,
      f
    );
  }
  f = message.getDisclosedContractsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      7,
      f,
      com_daml_ledger_api_v2_commands_pb.DisclosedContract.serializeBinaryToWriter
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      8,
      f
    );
  }
  f = message.getPackageIdSelectionPreferenceList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      9,
      f
    );
  }
  f = message.getVerboseHashing();
  if (f) {
    writer.writeBool(
      10,
      f
    );
  }
  f = message.getPrefetchContractKeysList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      15,
      f,
      com_daml_ledger_api_v2_commands_pb.PrefetchContractKey.serializeBinaryToWriter
    );
  }
  f = message.getEstimateTrafficCost();
  if (f != null) {
    writer.writeMessage(
      16,
      f,
      proto.com.daml.ledger.api.v2.interactive.CostEstimationHints.serializeBinaryToWriter
    );
  }
};


/**
 * optional string user_id = 1;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getUserId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setUserId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional string command_id = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getCommandId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setCommandId = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * repeated com.daml.ledger.api.v2.Command commands = 3;
 * @return {!Array<!proto.com.daml.ledger.api.v2.Command>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getCommandsList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.Command>} */ (
    jspb.Message.getRepeatedWrapperField(this, com_daml_ledger_api_v2_commands_pb.Command, 3));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.Command>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setCommandsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.Command=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.Command}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addCommands = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.com.daml.ledger.api.v2.Command, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearCommandsList = function() {
  return this.setCommandsList([]);
};


/**
 * optional MinLedgerTime min_ledger_time = 4;
 * @return {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getMinLedgerTime = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime, 4));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setMinLedgerTime = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearMinLedgerTime = function() {
  return this.setMinLedgerTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.hasMinLedgerTime = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional google.protobuf.Timestamp max_record_time = 11;
 * @return {?proto.google.protobuf.Timestamp}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getMaxRecordTime = function() {
  return /** @type{?proto.google.protobuf.Timestamp} */ (
    jspb.Message.getWrapperField(this, google_protobuf_timestamp_pb.Timestamp, 11));
};


/**
 * @param {?proto.google.protobuf.Timestamp|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setMaxRecordTime = function(value) {
  return jspb.Message.setWrapperField(this, 11, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearMaxRecordTime = function() {
  return this.setMaxRecordTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.hasMaxRecordTime = function() {
  return jspb.Message.getField(this, 11) != null;
};


/**
 * repeated string act_as = 5;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getActAsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 5));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setActAsList = function(value) {
  return jspb.Message.setField(this, 5, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addActAs = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 5, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearActAsList = function() {
  return this.setActAsList([]);
};


/**
 * repeated string read_as = 6;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getReadAsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 6));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setReadAsList = function(value) {
  return jspb.Message.setField(this, 6, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addReadAs = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 6, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearReadAsList = function() {
  return this.setReadAsList([]);
};


/**
 * repeated com.daml.ledger.api.v2.DisclosedContract disclosed_contracts = 7;
 * @return {!Array<!proto.com.daml.ledger.api.v2.DisclosedContract>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getDisclosedContractsList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.DisclosedContract>} */ (
    jspb.Message.getRepeatedWrapperField(this, com_daml_ledger_api_v2_commands_pb.DisclosedContract, 7));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.DisclosedContract>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setDisclosedContractsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 7, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.DisclosedContract=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.DisclosedContract}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addDisclosedContracts = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 7, opt_value, proto.com.daml.ledger.api.v2.DisclosedContract, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearDisclosedContractsList = function() {
  return this.setDisclosedContractsList([]);
};


/**
 * optional string synchronizer_id = 8;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 8, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 8, value);
};


/**
 * repeated string package_id_selection_preference = 9;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getPackageIdSelectionPreferenceList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 9));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setPackageIdSelectionPreferenceList = function(value) {
  return jspb.Message.setField(this, 9, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addPackageIdSelectionPreference = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 9, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearPackageIdSelectionPreferenceList = function() {
  return this.setPackageIdSelectionPreferenceList([]);
};


/**
 * optional bool verbose_hashing = 10;
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getVerboseHashing = function() {
  return /** @type {boolean} */ (jspb.Message.getBooleanFieldWithDefault(this, 10, false));
};


/**
 * @param {boolean} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setVerboseHashing = function(value) {
  return jspb.Message.setProto3BooleanField(this, 10, value);
};


/**
 * repeated com.daml.ledger.api.v2.PrefetchContractKey prefetch_contract_keys = 15;
 * @return {!Array<!proto.com.daml.ledger.api.v2.PrefetchContractKey>}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getPrefetchContractKeysList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.PrefetchContractKey>} */ (
    jspb.Message.getRepeatedWrapperField(this, com_daml_ledger_api_v2_commands_pb.PrefetchContractKey, 15));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.PrefetchContractKey>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setPrefetchContractKeysList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 15, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.PrefetchContractKey=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.PrefetchContractKey}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.addPrefetchContractKeys = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 15, opt_value, proto.com.daml.ledger.api.v2.PrefetchContractKey, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearPrefetchContractKeysList = function() {
  return this.setPrefetchContractKeysList([]);
};


/**
 * optional CostEstimationHints estimate_traffic_cost = 16;
 * @return {?proto.com.daml.ledger.api.v2.interactive.CostEstimationHints}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.getEstimateTrafficCost = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.CostEstimationHints} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.CostEstimationHints, 16));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.CostEstimationHints|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.setEstimateTrafficCost = function(value) {
  return jspb.Message.setWrapperField(this, 16, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.clearEstimateTrafficCost = function() {
  return this.setEstimateTrafficCost(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionRequest.prototype.hasEstimateTrafficCost = function() {
  return jspb.Message.getField(this, 16) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
preparedTransaction: (f = msg.getPreparedTransaction()) && proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject(includeInstance, f),
preparedTransactionHash: msg.getPreparedTransactionHash_asB64(),
hashingSchemeVersion: jspb.Message.getFieldWithDefault(msg, 3, 0),
hashingDetails: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
costEstimation: (f = msg.getCostEstimation()) && proto.com.daml.ledger.api.v2.interactive.CostEstimation.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse;
  return proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PreparedTransaction;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader);
      msg.setPreparedTransaction(value);
      break;
    case 2:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setPreparedTransactionHash(value);
      break;
    case 3:
      var value = /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (reader.readEnum());
      msg.setHashingSchemeVersion(value);
      break;
    case 4:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setHashingDetails(value);
      break;
    case 5:
      var value = new proto.com.daml.ledger.api.v2.interactive.CostEstimation;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.CostEstimation.deserializeBinaryFromReader);
      msg.setCostEstimation(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPreparedTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter
    );
  }
  f = message.getPreparedTransactionHash_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      2,
      f
    );
  }
  f = message.getHashingSchemeVersion();
  if (f !== 0.0) {
    writer.writeEnum(
      3,
      f
    );
  }
  f = /** @type {string} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeString(
      4,
      f
    );
  }
  f = message.getCostEstimation();
  if (f != null) {
    writer.writeMessage(
      5,
      f,
      proto.com.daml.ledger.api.v2.interactive.CostEstimation.serializeBinaryToWriter
    );
  }
};


/**
 * optional PreparedTransaction prepared_transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getPreparedTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PreparedTransaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.setPreparedTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.clearPreparedTransaction = function() {
  return this.setPreparedTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.hasPreparedTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional bytes prepared_transaction_hash = 2;
 * @return {!(string|Uint8Array)}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getPreparedTransactionHash = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * optional bytes prepared_transaction_hash = 2;
 * This is a type-conversion wrapper around `getPreparedTransactionHash()`
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getPreparedTransactionHash_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getPreparedTransactionHash()));
};


/**
 * optional bytes prepared_transaction_hash = 2;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getPreparedTransactionHash()`
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getPreparedTransactionHash_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getPreparedTransactionHash()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.setPreparedTransactionHash = function(value) {
  return jspb.Message.setProto3BytesField(this, 2, value);
};


/**
 * optional HashingSchemeVersion hashing_scheme_version = 3;
 * @return {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getHashingSchemeVersion = function() {
  return /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (jspb.Message.getFieldWithDefault(this, 3, 0));
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.setHashingSchemeVersion = function(value) {
  return jspb.Message.setProto3EnumField(this, 3, value);
};


/**
 * optional string hashing_details = 4;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getHashingDetails = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 4, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.setHashingDetails = function(value) {
  return jspb.Message.setField(this, 4, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.clearHashingDetails = function() {
  return jspb.Message.setField(this, 4, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.hasHashingDetails = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional CostEstimation cost_estimation = 5;
 * @return {?proto.com.daml.ledger.api.v2.interactive.CostEstimation}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.getCostEstimation = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.CostEstimation} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.CostEstimation, 5));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.CostEstimation|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.setCostEstimation = function(value) {
  return jspb.Message.setWrapperField(this, 5, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.clearCostEstimation = function() {
  return this.setCostEstimation(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PrepareSubmissionResponse.prototype.hasCostEstimation = function() {
  return jspb.Message.getField(this, 5) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.repeatedFields_ = [2];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.toObject = function(includeInstance, msg) {
  var f, obj = {
party: jspb.Message.getFieldWithDefault(msg, 1, ""),
signaturesList: jspb.Message.toObjectList(msg.getSignaturesList(),
    com_daml_ledger_api_v2_crypto_pb.Signature.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures;
  return proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setParty(value);
      break;
    case 2:
      var value = new com_daml_ledger_api_v2_crypto_pb.Signature;
      reader.readMessage(value,com_daml_ledger_api_v2_crypto_pb.Signature.deserializeBinaryFromReader);
      msg.addSignatures(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getParty();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getSignaturesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      2,
      f,
      com_daml_ledger_api_v2_crypto_pb.Signature.serializeBinaryToWriter
    );
  }
};


/**
 * optional string party = 1;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.getParty = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} returns this
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.setParty = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * repeated com.daml.ledger.api.v2.Signature signatures = 2;
 * @return {!Array<!proto.com.daml.ledger.api.v2.Signature>}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.getSignaturesList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.Signature>} */ (
    jspb.Message.getRepeatedWrapperField(this, com_daml_ledger_api_v2_crypto_pb.Signature, 2));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.Signature>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} returns this
*/
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.setSignaturesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 2, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.Signature=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.Signature}
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.addSignatures = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 2, opt_value, proto.com.daml.ledger.api.v2.Signature, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures} returns this
 */
proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.prototype.clearSignaturesList = function() {
  return this.setSignaturesList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PartySignatures.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PartySignatures} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.toObject = function(includeInstance, msg) {
  var f, obj = {
signaturesList: jspb.Message.toObjectList(msg.getSignaturesList(),
    proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PartySignatures;
  return proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PartySignatures} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.deserializeBinaryFromReader);
      msg.addSignatures(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PartySignatures.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PartySignatures} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSignaturesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures.serializeBinaryToWriter
    );
  }
};


/**
 * repeated SinglePartySignatures signatures = 1;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures>}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.getSignaturesList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures, 1));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PartySignatures} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.setSignaturesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.addSignatures = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.com.daml.ledger.api.v2.interactive.SinglePartySignatures, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PartySignatures} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PartySignatures.prototype.clearSignaturesList = function() {
  return this.setSignaturesList([]);
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_ = [[3,4]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.DeduplicationPeriodCase = {
  DEDUPLICATION_PERIOD_NOT_SET: 0,
  DEDUPLICATION_DURATION: 3,
  DEDUPLICATION_OFFSET: 4
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.DeduplicationPeriodCase}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getDeduplicationPeriodCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.DeduplicationPeriodCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
preparedTransaction: (f = msg.getPreparedTransaction()) && proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject(includeInstance, f),
partySignatures: (f = msg.getPartySignatures()) && proto.com.daml.ledger.api.v2.interactive.PartySignatures.toObject(includeInstance, f),
deduplicationDuration: (f = msg.getDeduplicationDuration()) && google_protobuf_duration_pb.Duration.toObject(includeInstance, f),
deduplicationOffset: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
submissionId: jspb.Message.getFieldWithDefault(msg, 5, ""),
userId: jspb.Message.getFieldWithDefault(msg, 6, ""),
hashingSchemeVersion: jspb.Message.getFieldWithDefault(msg, 7, 0),
minLedgerTime: (f = msg.getMinLedgerTime()) && proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PreparedTransaction;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader);
      msg.setPreparedTransaction(value);
      break;
    case 2:
      var value = new proto.com.daml.ledger.api.v2.interactive.PartySignatures;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinaryFromReader);
      msg.setPartySignatures(value);
      break;
    case 3:
      var value = new google_protobuf_duration_pb.Duration;
      reader.readMessage(value,google_protobuf_duration_pb.Duration.deserializeBinaryFromReader);
      msg.setDeduplicationDuration(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setDeduplicationOffset(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSubmissionId(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setUserId(value);
      break;
    case 7:
      var value = /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (reader.readEnum());
      msg.setHashingSchemeVersion(value);
      break;
    case 8:
      var value = new proto.com.daml.ledger.api.v2.interactive.MinLedgerTime;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader);
      msg.setMinLedgerTime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPreparedTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter
    );
  }
  f = message.getPartySignatures();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.com.daml.ledger.api.v2.interactive.PartySignatures.serializeBinaryToWriter
    );
  }
  f = message.getDeduplicationDuration();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_duration_pb.Duration.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getSubmissionId();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getUserId();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
  f = message.getHashingSchemeVersion();
  if (f !== 0.0) {
    writer.writeEnum(
      7,
      f
    );
  }
  f = message.getMinLedgerTime();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter
    );
  }
};


/**
 * optional PreparedTransaction prepared_transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getPreparedTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PreparedTransaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setPreparedTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.clearPreparedTransaction = function() {
  return this.setPreparedTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.hasPreparedTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional PartySignatures party_signatures = 2;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getPartySignatures = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PartySignatures} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PartySignatures, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PartySignatures|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setPartySignatures = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.clearPartySignatures = function() {
  return this.setPartySignatures(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.hasPartySignatures = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.Duration deduplication_duration = 3;
 * @return {?proto.google.protobuf.Duration}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getDeduplicationDuration = function() {
  return /** @type{?proto.google.protobuf.Duration} */ (
    jspb.Message.getWrapperField(this, google_protobuf_duration_pb.Duration, 3));
};


/**
 * @param {?proto.google.protobuf.Duration|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setDeduplicationDuration = function(value) {
  return jspb.Message.setOneofWrapperField(this, 3, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.clearDeduplicationDuration = function() {
  return this.setDeduplicationDuration(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.hasDeduplicationDuration = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional int64 deduplication_offset = 4;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getDeduplicationOffset = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setDeduplicationOffset = function(value) {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_[0], value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.clearDeduplicationOffset = function() {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.oneofGroups_[0], undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.hasDeduplicationOffset = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional string submission_id = 5;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getSubmissionId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setSubmissionId = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional string user_id = 6;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getUserId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setUserId = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};


/**
 * optional HashingSchemeVersion hashing_scheme_version = 7;
 * @return {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getHashingSchemeVersion = function() {
  return /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setHashingSchemeVersion = function(value) {
  return jspb.Message.setProto3EnumField(this, 7, value);
};


/**
 * optional MinLedgerTime min_ledger_time = 8;
 * @return {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.getMinLedgerTime = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime, 8));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.setMinLedgerTime = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.clearMinLedgerTime = function() {
  return this.setMinLedgerTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionRequest.prototype.hasMinLedgerTime = function() {
  return jspb.Message.getField(this, 8) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.toObject = function(includeInstance, msg) {
  var f, obj = {

  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_ = [[3,4]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.DeduplicationPeriodCase = {
  DEDUPLICATION_PERIOD_NOT_SET: 0,
  DEDUPLICATION_DURATION: 3,
  DEDUPLICATION_OFFSET: 4
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.DeduplicationPeriodCase}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getDeduplicationPeriodCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.DeduplicationPeriodCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
preparedTransaction: (f = msg.getPreparedTransaction()) && proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject(includeInstance, f),
partySignatures: (f = msg.getPartySignatures()) && proto.com.daml.ledger.api.v2.interactive.PartySignatures.toObject(includeInstance, f),
deduplicationDuration: (f = msg.getDeduplicationDuration()) && google_protobuf_duration_pb.Duration.toObject(includeInstance, f),
deduplicationOffset: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
submissionId: jspb.Message.getFieldWithDefault(msg, 5, ""),
userId: jspb.Message.getFieldWithDefault(msg, 6, ""),
hashingSchemeVersion: jspb.Message.getFieldWithDefault(msg, 7, 0),
minLedgerTime: (f = msg.getMinLedgerTime()) && proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PreparedTransaction;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader);
      msg.setPreparedTransaction(value);
      break;
    case 2:
      var value = new proto.com.daml.ledger.api.v2.interactive.PartySignatures;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinaryFromReader);
      msg.setPartySignatures(value);
      break;
    case 3:
      var value = new google_protobuf_duration_pb.Duration;
      reader.readMessage(value,google_protobuf_duration_pb.Duration.deserializeBinaryFromReader);
      msg.setDeduplicationDuration(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setDeduplicationOffset(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSubmissionId(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setUserId(value);
      break;
    case 7:
      var value = /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (reader.readEnum());
      msg.setHashingSchemeVersion(value);
      break;
    case 8:
      var value = new proto.com.daml.ledger.api.v2.interactive.MinLedgerTime;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader);
      msg.setMinLedgerTime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPreparedTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter
    );
  }
  f = message.getPartySignatures();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.com.daml.ledger.api.v2.interactive.PartySignatures.serializeBinaryToWriter
    );
  }
  f = message.getDeduplicationDuration();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_duration_pb.Duration.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getSubmissionId();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getUserId();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
  f = message.getHashingSchemeVersion();
  if (f !== 0.0) {
    writer.writeEnum(
      7,
      f
    );
  }
  f = message.getMinLedgerTime();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter
    );
  }
};


/**
 * optional PreparedTransaction prepared_transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getPreparedTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PreparedTransaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setPreparedTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.clearPreparedTransaction = function() {
  return this.setPreparedTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.hasPreparedTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional PartySignatures party_signatures = 2;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getPartySignatures = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PartySignatures} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PartySignatures, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PartySignatures|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setPartySignatures = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.clearPartySignatures = function() {
  return this.setPartySignatures(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.hasPartySignatures = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.Duration deduplication_duration = 3;
 * @return {?proto.google.protobuf.Duration}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getDeduplicationDuration = function() {
  return /** @type{?proto.google.protobuf.Duration} */ (
    jspb.Message.getWrapperField(this, google_protobuf_duration_pb.Duration, 3));
};


/**
 * @param {?proto.google.protobuf.Duration|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setDeduplicationDuration = function(value) {
  return jspb.Message.setOneofWrapperField(this, 3, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.clearDeduplicationDuration = function() {
  return this.setDeduplicationDuration(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.hasDeduplicationDuration = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional int64 deduplication_offset = 4;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getDeduplicationOffset = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setDeduplicationOffset = function(value) {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_[0], value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.clearDeduplicationOffset = function() {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.oneofGroups_[0], undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.hasDeduplicationOffset = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional string submission_id = 5;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getSubmissionId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setSubmissionId = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional string user_id = 6;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getUserId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setUserId = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};


/**
 * optional HashingSchemeVersion hashing_scheme_version = 7;
 * @return {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getHashingSchemeVersion = function() {
  return /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setHashingSchemeVersion = function(value) {
  return jspb.Message.setProto3EnumField(this, 7, value);
};


/**
 * optional MinLedgerTime min_ledger_time = 8;
 * @return {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.getMinLedgerTime = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime, 8));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.setMinLedgerTime = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.clearMinLedgerTime = function() {
  return this.setMinLedgerTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitRequest.prototype.hasMinLedgerTime = function() {
  return jspb.Message.getField(this, 8) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
updateId: jspb.Message.getFieldWithDefault(msg, 1, ""),
completionOffset: jspb.Message.getFieldWithDefault(msg, 2, 0)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setUpdateId(value);
      break;
    case 2:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setCompletionOffset(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getUpdateId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getCompletionOffset();
  if (f !== 0) {
    writer.writeInt64(
      2,
      f
    );
  }
};


/**
 * optional string update_id = 1;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.getUpdateId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.setUpdateId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional int64 completion_offset = 2;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.getCompletionOffset = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 2, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitResponse.prototype.setCompletionOffset = function(value) {
  return jspb.Message.setProto3IntField(this, 2, value);
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_ = [[3,4]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.DeduplicationPeriodCase = {
  DEDUPLICATION_PERIOD_NOT_SET: 0,
  DEDUPLICATION_DURATION: 3,
  DEDUPLICATION_OFFSET: 4
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.DeduplicationPeriodCase}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getDeduplicationPeriodCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.DeduplicationPeriodCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
preparedTransaction: (f = msg.getPreparedTransaction()) && proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject(includeInstance, f),
partySignatures: (f = msg.getPartySignatures()) && proto.com.daml.ledger.api.v2.interactive.PartySignatures.toObject(includeInstance, f),
deduplicationDuration: (f = msg.getDeduplicationDuration()) && google_protobuf_duration_pb.Duration.toObject(includeInstance, f),
deduplicationOffset: (f = jspb.Message.getField(msg, 4)) == null ? undefined : f,
submissionId: jspb.Message.getFieldWithDefault(msg, 5, ""),
userId: jspb.Message.getFieldWithDefault(msg, 6, ""),
hashingSchemeVersion: jspb.Message.getFieldWithDefault(msg, 7, 0),
minLedgerTime: (f = msg.getMinLedgerTime()) && proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject(includeInstance, f),
transactionFormat: (f = msg.getTransactionFormat()) && com_daml_ledger_api_v2_transaction_filter_pb.TransactionFormat.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PreparedTransaction;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader);
      msg.setPreparedTransaction(value);
      break;
    case 2:
      var value = new proto.com.daml.ledger.api.v2.interactive.PartySignatures;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PartySignatures.deserializeBinaryFromReader);
      msg.setPartySignatures(value);
      break;
    case 3:
      var value = new google_protobuf_duration_pb.Duration;
      reader.readMessage(value,google_protobuf_duration_pb.Duration.deserializeBinaryFromReader);
      msg.setDeduplicationDuration(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readInt64());
      msg.setDeduplicationOffset(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSubmissionId(value);
      break;
    case 6:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setUserId(value);
      break;
    case 7:
      var value = /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (reader.readEnum());
      msg.setHashingSchemeVersion(value);
      break;
    case 8:
      var value = new proto.com.daml.ledger.api.v2.interactive.MinLedgerTime;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader);
      msg.setMinLedgerTime(value);
      break;
    case 9:
      var value = new com_daml_ledger_api_v2_transaction_filter_pb.TransactionFormat;
      reader.readMessage(value,com_daml_ledger_api_v2_transaction_filter_pb.TransactionFormat.deserializeBinaryFromReader);
      msg.setTransactionFormat(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPreparedTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter
    );
  }
  f = message.getPartySignatures();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.com.daml.ledger.api.v2.interactive.PartySignatures.serializeBinaryToWriter
    );
  }
  f = message.getDeduplicationDuration();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_duration_pb.Duration.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 4));
  if (f != null) {
    writer.writeInt64(
      4,
      f
    );
  }
  f = message.getSubmissionId();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getUserId();
  if (f.length > 0) {
    writer.writeString(
      6,
      f
    );
  }
  f = message.getHashingSchemeVersion();
  if (f !== 0.0) {
    writer.writeEnum(
      7,
      f
    );
  }
  f = message.getMinLedgerTime();
  if (f != null) {
    writer.writeMessage(
      8,
      f,
      proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter
    );
  }
  f = message.getTransactionFormat();
  if (f != null) {
    writer.writeMessage(
      9,
      f,
      com_daml_ledger_api_v2_transaction_filter_pb.TransactionFormat.serializeBinaryToWriter
    );
  }
};


/**
 * optional PreparedTransaction prepared_transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getPreparedTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PreparedTransaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PreparedTransaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setPreparedTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearPreparedTransaction = function() {
  return this.setPreparedTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasPreparedTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional PartySignatures party_signatures = 2;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PartySignatures}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getPartySignatures = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PartySignatures} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PartySignatures, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PartySignatures|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setPartySignatures = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearPartySignatures = function() {
  return this.setPartySignatures(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasPartySignatures = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional google.protobuf.Duration deduplication_duration = 3;
 * @return {?proto.google.protobuf.Duration}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getDeduplicationDuration = function() {
  return /** @type{?proto.google.protobuf.Duration} */ (
    jspb.Message.getWrapperField(this, google_protobuf_duration_pb.Duration, 3));
};


/**
 * @param {?proto.google.protobuf.Duration|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setDeduplicationDuration = function(value) {
  return jspb.Message.setOneofWrapperField(this, 3, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearDeduplicationDuration = function() {
  return this.setDeduplicationDuration(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasDeduplicationDuration = function() {
  return jspb.Message.getField(this, 3) != null;
};


/**
 * optional int64 deduplication_offset = 4;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getDeduplicationOffset = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setDeduplicationOffset = function(value) {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_[0], value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearDeduplicationOffset = function() {
  return jspb.Message.setOneofField(this, 4, proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.oneofGroups_[0], undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasDeduplicationOffset = function() {
  return jspb.Message.getField(this, 4) != null;
};


/**
 * optional string submission_id = 5;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getSubmissionId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setSubmissionId = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional string user_id = 6;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getUserId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 6, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setUserId = function(value) {
  return jspb.Message.setProto3StringField(this, 6, value);
};


/**
 * optional HashingSchemeVersion hashing_scheme_version = 7;
 * @return {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getHashingSchemeVersion = function() {
  return /** @type {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} */ (jspb.Message.getFieldWithDefault(this, 7, 0));
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setHashingSchemeVersion = function(value) {
  return jspb.Message.setProto3EnumField(this, 7, value);
};


/**
 * optional MinLedgerTime min_ledger_time = 8;
 * @return {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getMinLedgerTime = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime, 8));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.MinLedgerTime|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setMinLedgerTime = function(value) {
  return jspb.Message.setWrapperField(this, 8, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearMinLedgerTime = function() {
  return this.setMinLedgerTime(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasMinLedgerTime = function() {
  return jspb.Message.getField(this, 8) != null;
};


/**
 * optional com.daml.ledger.api.v2.TransactionFormat transaction_format = 9;
 * @return {?proto.com.daml.ledger.api.v2.TransactionFormat}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.getTransactionFormat = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.TransactionFormat} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_transaction_filter_pb.TransactionFormat, 9));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.TransactionFormat|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.setTransactionFormat = function(value) {
  return jspb.Message.setWrapperField(this, 9, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.clearTransactionFormat = function() {
  return this.setTransactionFormat(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionRequest.prototype.hasTransactionFormat = function() {
  return jspb.Message.getField(this, 9) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
transaction: (f = msg.getTransaction()) && com_daml_ledger_api_v2_transaction_pb.Transaction.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse;
  return proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new com_daml_ledger_api_v2_transaction_pb.Transaction;
      reader.readMessage(value,com_daml_ledger_api_v2_transaction_pb.Transaction.deserializeBinaryFromReader);
      msg.setTransaction(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      com_daml_ledger_api_v2_transaction_pb.Transaction.serializeBinaryToWriter
    );
  }
};


/**
 * optional com.daml.ledger.api.v2.Transaction transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.Transaction}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.getTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.Transaction} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_transaction_pb.Transaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.Transaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse} returns this
*/
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.setTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.clearTransaction = function() {
  return this.setTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.ExecuteSubmissionAndWaitForTransactionResponse.prototype.hasTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.oneofGroups_ = [[1,2]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.TimeCase = {
  TIME_NOT_SET: 0,
  MIN_LEDGER_TIME_ABS: 1,
  MIN_LEDGER_TIME_REL: 2
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.TimeCase}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.getTimeCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.TimeCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.toObject = function(includeInstance, msg) {
  var f, obj = {
minLedgerTimeAbs: (f = msg.getMinLedgerTimeAbs()) && google_protobuf_timestamp_pb.Timestamp.toObject(includeInstance, f),
minLedgerTimeRel: (f = msg.getMinLedgerTimeRel()) && google_protobuf_duration_pb.Duration.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.MinLedgerTime;
  return proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new google_protobuf_timestamp_pb.Timestamp;
      reader.readMessage(value,google_protobuf_timestamp_pb.Timestamp.deserializeBinaryFromReader);
      msg.setMinLedgerTimeAbs(value);
      break;
    case 2:
      var value = new google_protobuf_duration_pb.Duration;
      reader.readMessage(value,google_protobuf_duration_pb.Duration.deserializeBinaryFromReader);
      msg.setMinLedgerTimeRel(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getMinLedgerTimeAbs();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      google_protobuf_timestamp_pb.Timestamp.serializeBinaryToWriter
    );
  }
  f = message.getMinLedgerTimeRel();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      google_protobuf_duration_pb.Duration.serializeBinaryToWriter
    );
  }
};


/**
 * optional google.protobuf.Timestamp min_ledger_time_abs = 1;
 * @return {?proto.google.protobuf.Timestamp}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.getMinLedgerTimeAbs = function() {
  return /** @type{?proto.google.protobuf.Timestamp} */ (
    jspb.Message.getWrapperField(this, google_protobuf_timestamp_pb.Timestamp, 1));
};


/**
 * @param {?proto.google.protobuf.Timestamp|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} returns this
*/
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.setMinLedgerTimeAbs = function(value) {
  return jspb.Message.setOneofWrapperField(this, 1, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} returns this
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.clearMinLedgerTimeAbs = function() {
  return this.setMinLedgerTimeAbs(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.hasMinLedgerTimeAbs = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional google.protobuf.Duration min_ledger_time_rel = 2;
 * @return {?proto.google.protobuf.Duration}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.getMinLedgerTimeRel = function() {
  return /** @type{?proto.google.protobuf.Duration} */ (
    jspb.Message.getWrapperField(this, google_protobuf_duration_pb.Duration, 2));
};


/**
 * @param {?proto.google.protobuf.Duration|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} returns this
*/
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.setMinLedgerTimeRel = function(value) {
  return jspb.Message.setOneofWrapperField(this, 2, proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.MinLedgerTime} returns this
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.clearMinLedgerTimeRel = function() {
  return this.setMinLedgerTimeRel(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.MinLedgerTime.prototype.hasMinLedgerTimeRel = function() {
  return jspb.Message.getField(this, 2) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.toObject = function(includeInstance, msg) {
  var f, obj = {
transaction: (f = msg.getTransaction()) && proto.com.daml.ledger.api.v2.interactive.DamlTransaction.toObject(includeInstance, f),
metadata: (f = msg.getMetadata()) && proto.com.daml.ledger.api.v2.interactive.Metadata.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PreparedTransaction;
  return proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.DamlTransaction.deserializeBinaryFromReader);
      msg.setTransaction(value);
      break;
    case 2:
      var value = new proto.com.daml.ledger.api.v2.interactive.Metadata;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.Metadata.deserializeBinaryFromReader);
      msg.setMetadata(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getTransaction();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.DamlTransaction.serializeBinaryToWriter
    );
  }
  f = message.getMetadata();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.com.daml.ledger.api.v2.interactive.Metadata.serializeBinaryToWriter
    );
  }
};


/**
 * optional DamlTransaction transaction = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.DamlTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.getTransaction = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.DamlTransaction} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.DamlTransaction, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.DamlTransaction|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.setTransaction = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.clearTransaction = function() {
  return this.setTransaction(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.hasTransaction = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional Metadata metadata = 2;
 * @return {?proto.com.daml.ledger.api.v2.interactive.Metadata}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.getMetadata = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.Metadata} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.Metadata, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.Metadata|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.setMetadata = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PreparedTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.clearMetadata = function() {
  return this.setMetadata(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PreparedTransaction.prototype.hasMetadata = function() {
  return jspb.Message.getField(this, 2) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.repeatedFields_ = [7,8];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.Metadata.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.toObject = function(includeInstance, msg) {
  var f, obj = {
submitterInfo: (f = msg.getSubmitterInfo()) && proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.toObject(includeInstance, f),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 3, ""),
mediatorGroup: jspb.Message.getFieldWithDefault(msg, 4, 0),
transactionUuid: jspb.Message.getFieldWithDefault(msg, 5, ""),
preparationTime: jspb.Message.getFieldWithDefault(msg, 6, 0),
inputContractsList: jspb.Message.toObjectList(msg.getInputContractsList(),
    proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.toObject, includeInstance),
minLedgerEffectiveTime: (f = jspb.Message.getField(msg, 9)) == null ? undefined : f,
maxLedgerEffectiveTime: (f = jspb.Message.getField(msg, 10)) == null ? undefined : f,
globalKeyMappingList: jspb.Message.toObjectList(msg.getGlobalKeyMappingList(),
    proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.toObject, includeInstance),
maxRecordTime: (f = jspb.Message.getField(msg, 11)) == null ? undefined : f
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.Metadata;
  return proto.com.daml.ledger.api.v2.interactive.Metadata.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 2:
      var value = new proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.deserializeBinaryFromReader);
      msg.setSubmitterInfo(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    case 4:
      var value = /** @type {number} */ (reader.readUint32());
      msg.setMediatorGroup(value);
      break;
    case 5:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setTransactionUuid(value);
      break;
    case 6:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setPreparationTime(value);
      break;
    case 7:
      var value = new proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.deserializeBinaryFromReader);
      msg.addInputContracts(value);
      break;
    case 9:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setMinLedgerEffectiveTime(value);
      break;
    case 10:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setMaxLedgerEffectiveTime(value);
      break;
    case 8:
      var value = new proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.deserializeBinaryFromReader);
      msg.addGlobalKeyMapping(value);
      break;
    case 11:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setMaxRecordTime(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.Metadata.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getSubmitterInfo();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.serializeBinaryToWriter
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getMediatorGroup();
  if (f !== 0) {
    writer.writeUint32(
      4,
      f
    );
  }
  f = message.getTransactionUuid();
  if (f.length > 0) {
    writer.writeString(
      5,
      f
    );
  }
  f = message.getPreparationTime();
  if (f !== 0) {
    writer.writeUint64(
      6,
      f
    );
  }
  f = message.getInputContractsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      7,
      f,
      proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 9));
  if (f != null) {
    writer.writeUint64(
      9,
      f
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 10));
  if (f != null) {
    writer.writeUint64(
      10,
      f
    );
  }
  f = message.getGlobalKeyMappingList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      8,
      f,
      proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.serializeBinaryToWriter
    );
  }
  f = /** @type {number} */ (jspb.Message.getField(message, 11));
  if (f != null) {
    writer.writeUint64(
      11,
      f
    );
  }
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.toObject = function(includeInstance, msg) {
  var f, obj = {
actAsList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
commandId: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo;
  return proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addActAs(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setCommandId(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getActAsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getCommandId();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * repeated string act_as = 1;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.getActAsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.setActAsList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.addActAs = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.clearActAsList = function() {
  return this.setActAsList([]);
};


/**
 * optional string command_id = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.getCommandId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo.prototype.setCommandId = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.toObject = function(includeInstance, msg) {
  var f, obj = {
key: (f = msg.getKey()) && com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb.GlobalKey.toObject(includeInstance, f),
value: (f = msg.getValue()) && com_daml_ledger_api_v2_value_pb.Value.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry;
  return proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb.GlobalKey;
      reader.readMessage(value,com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb.GlobalKey.deserializeBinaryFromReader);
      msg.setKey(value);
      break;
    case 2:
      var value = new com_daml_ledger_api_v2_value_pb.Value;
      reader.readMessage(value,com_daml_ledger_api_v2_value_pb.Value.deserializeBinaryFromReader);
      msg.setValue(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getKey();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb.GlobalKey.serializeBinaryToWriter
    );
  }
  f = message.getValue();
  if (f != null) {
    writer.writeMessage(
      2,
      f,
      com_daml_ledger_api_v2_value_pb.Value.serializeBinaryToWriter
    );
  }
};


/**
 * optional GlobalKey key = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.GlobalKey}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.getKey = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.GlobalKey} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_interactive_interactive_submission_common_data_pb.GlobalKey, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.GlobalKey|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.setKey = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.clearKey = function() {
  return this.setKey(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.hasKey = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional com.daml.ledger.api.v2.Value value = 2;
 * @return {?proto.com.daml.ledger.api.v2.Value}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.getValue = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.Value} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_value_pb.Value, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.Value|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.setValue = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.clearValue = function() {
  return this.setValue(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry.prototype.hasValue = function() {
  return jspb.Message.getField(this, 2) != null;
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.oneofGroups_ = [[1]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.ContractCase = {
  CONTRACT_NOT_SET: 0,
  V1: 1
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.ContractCase}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getContractCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.ContractCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.toObject = function(includeInstance, msg) {
  var f, obj = {
v1: (f = msg.getV1()) && com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Create.toObject(includeInstance, f),
createdAt: jspb.Message.getFieldWithDefault(msg, 1000, 0),
eventBlob: msg.getEventBlob_asB64()
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract;
  return proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Create;
      reader.readMessage(value,com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Create.deserializeBinaryFromReader);
      msg.setV1(value);
      break;
    case 1000:
      var value = /** @type {number} */ (reader.readUint64());
      msg.setCreatedAt(value);
      break;
    case 1002:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setEventBlob(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getV1();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Create.serializeBinaryToWriter
    );
  }
  f = message.getCreatedAt();
  if (f !== 0) {
    writer.writeUint64(
      1000,
      f
    );
  }
  f = message.getEventBlob_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      1002,
      f
    );
  }
};


/**
 * optional transaction.v1.Create v1 = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Create}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getV1 = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Create} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Create, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Create|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.setV1 = function(value) {
  return jspb.Message.setOneofWrapperField(this, 1, proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.clearV1 = function() {
  return this.setV1(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.hasV1 = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional uint64 created_at = 1000;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getCreatedAt = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1000, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.setCreatedAt = function(value) {
  return jspb.Message.setProto3IntField(this, 1000, value);
};


/**
 * optional bytes event_blob = 1002;
 * @return {!(string|Uint8Array)}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getEventBlob = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 1002, ""));
};


/**
 * optional bytes event_blob = 1002;
 * This is a type-conversion wrapper around `getEventBlob()`
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getEventBlob_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getEventBlob()));
};


/**
 * optional bytes event_blob = 1002;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getEventBlob()`
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.getEventBlob_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getEventBlob()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract.prototype.setEventBlob = function(value) {
  return jspb.Message.setProto3BytesField(this, 1002, value);
};


/**
 * optional SubmitterInfo submitter_info = 2;
 * @return {?proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getSubmitterInfo = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo, 2));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.Metadata.SubmitterInfo|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setSubmitterInfo = function(value) {
  return jspb.Message.setWrapperField(this, 2, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearSubmitterInfo = function() {
  return this.setSubmitterInfo(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.hasSubmitterInfo = function() {
  return jspb.Message.getField(this, 2) != null;
};


/**
 * optional string synchronizer_id = 3;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional uint32 mediator_group = 4;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getMediatorGroup = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 4, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setMediatorGroup = function(value) {
  return jspb.Message.setProto3IntField(this, 4, value);
};


/**
 * optional string transaction_uuid = 5;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getTransactionUuid = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 5, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setTransactionUuid = function(value) {
  return jspb.Message.setProto3StringField(this, 5, value);
};


/**
 * optional uint64 preparation_time = 6;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getPreparationTime = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 6, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setPreparationTime = function(value) {
  return jspb.Message.setProto3IntField(this, 6, value);
};


/**
 * repeated InputContract input_contracts = 7;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract>}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getInputContractsList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract, 7));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setInputContractsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 7, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.addInputContracts = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 7, opt_value, proto.com.daml.ledger.api.v2.interactive.Metadata.InputContract, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearInputContractsList = function() {
  return this.setInputContractsList([]);
};


/**
 * optional uint64 min_ledger_effective_time = 9;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getMinLedgerEffectiveTime = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 9, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setMinLedgerEffectiveTime = function(value) {
  return jspb.Message.setField(this, 9, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearMinLedgerEffectiveTime = function() {
  return jspb.Message.setField(this, 9, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.hasMinLedgerEffectiveTime = function() {
  return jspb.Message.getField(this, 9) != null;
};


/**
 * optional uint64 max_ledger_effective_time = 10;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getMaxLedgerEffectiveTime = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 10, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setMaxLedgerEffectiveTime = function(value) {
  return jspb.Message.setField(this, 10, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearMaxLedgerEffectiveTime = function() {
  return jspb.Message.setField(this, 10, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.hasMaxLedgerEffectiveTime = function() {
  return jspb.Message.getField(this, 10) != null;
};


/**
 * repeated GlobalKeyMappingEntry global_key_mapping = 8;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry>}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getGlobalKeyMappingList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry, 8));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
*/
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setGlobalKeyMappingList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 8, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.addGlobalKeyMapping = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 8, opt_value, proto.com.daml.ledger.api.v2.interactive.Metadata.GlobalKeyMappingEntry, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearGlobalKeyMappingList = function() {
  return this.setGlobalKeyMappingList([]);
};


/**
 * optional uint64 max_record_time = 11;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.getMaxRecordTime = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 11, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.setMaxRecordTime = function(value) {
  return jspb.Message.setField(this, 11, value);
};


/**
 * Clears the field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.Metadata} returns this
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.clearMaxRecordTime = function() {
  return jspb.Message.setField(this, 11, undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.Metadata.prototype.hasMaxRecordTime = function() {
  return jspb.Message.getField(this, 11) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.repeatedFields_ = [2,3,4];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.toObject = function(includeInstance, msg) {
  var f, obj = {
version: jspb.Message.getFieldWithDefault(msg, 1, ""),
rootsList: (f = jspb.Message.getRepeatedField(msg, 2)) == null ? undefined : f,
nodesList: jspb.Message.toObjectList(msg.getNodesList(),
    proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.toObject, includeInstance),
nodeSeedsList: jspb.Message.toObjectList(msg.getNodeSeedsList(),
    proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.toObject, includeInstance)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction;
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setVersion(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addRoots(value);
      break;
    case 3:
      var value = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.deserializeBinaryFromReader);
      msg.addNodes(value);
      break;
    case 4:
      var value = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.deserializeBinaryFromReader);
      msg.addNodeSeeds(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getVersion();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getRootsList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      2,
      f
    );
  }
  f = message.getNodesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      3,
      f,
      proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.serializeBinaryToWriter
    );
  }
  f = message.getNodeSeedsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      4,
      f,
      proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.serializeBinaryToWriter
    );
  }
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.toObject = function(includeInstance, msg) {
  var f, obj = {
nodeId: jspb.Message.getFieldWithDefault(msg, 1, 0),
seed: msg.getSeed_asB64()
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed;
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {number} */ (reader.readInt32());
      msg.setNodeId(value);
      break;
    case 2:
      var value = /** @type {!Uint8Array} */ (reader.readBytes());
      msg.setSeed(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNodeId();
  if (f !== 0) {
    writer.writeInt32(
      1,
      f
    );
  }
  f = message.getSeed_asU8();
  if (f.length > 0) {
    writer.writeBytes(
      2,
      f
    );
  }
};


/**
 * optional int32 node_id = 1;
 * @return {number}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.getNodeId = function() {
  return /** @type {number} */ (jspb.Message.getFieldWithDefault(this, 1, 0));
};


/**
 * @param {number} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.setNodeId = function(value) {
  return jspb.Message.setProto3IntField(this, 1, value);
};


/**
 * optional bytes seed = 2;
 * @return {!(string|Uint8Array)}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.getSeed = function() {
  return /** @type {!(string|Uint8Array)} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * optional bytes seed = 2;
 * This is a type-conversion wrapper around `getSeed()`
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.getSeed_asB64 = function() {
  return /** @type {string} */ (jspb.Message.bytesAsB64(
      this.getSeed()));
};


/**
 * optional bytes seed = 2;
 * Note that Uint8Array is not supported on all browsers.
 * @see http://caniuse.com/Uint8Array
 * This is a type-conversion wrapper around `getSeed()`
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.getSeed_asU8 = function() {
  return /** @type {!Uint8Array} */ (jspb.Message.bytesAsU8(
      this.getSeed()));
};


/**
 * @param {!(string|Uint8Array)} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed.prototype.setSeed = function(value) {
  return jspb.Message.setProto3BytesField(this, 2, value);
};



/**
 * Oneof group definitions for this message. Each group defines the field
 * numbers belonging to that group. When of these fields' value is set, all
 * other fields in the group are cleared. During deserialization, if multiple
 * fields are encountered for a group, only the last value seen will be kept.
 * @private {!Array<!Array<number>>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.oneofGroups_ = [[1000]];

/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.VersionedNodeCase = {
  VERSIONED_NODE_NOT_SET: 0,
  V1: 1000
};

/**
 * @return {proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.VersionedNodeCase}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.getVersionedNodeCase = function() {
  return /** @type {proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.VersionedNodeCase} */(jspb.Message.computeOneofCase(this, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.oneofGroups_[0]));
};



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.toObject = function(includeInstance, msg) {
  var f, obj = {
nodeId: jspb.Message.getFieldWithDefault(msg, 1, ""),
v1: (f = msg.getV1()) && com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Node.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node;
  return proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setNodeId(value);
      break;
    case 1000:
      var value = new com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Node;
      reader.readMessage(value,com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Node.deserializeBinaryFromReader);
      msg.setV1(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getNodeId();
  if (f.length > 0) {
    writer.writeString(
      1,
      f
    );
  }
  f = message.getV1();
  if (f != null) {
    writer.writeMessage(
      1000,
      f,
      com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Node.serializeBinaryToWriter
    );
  }
};


/**
 * optional string node_id = 1;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.getNodeId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.setNodeId = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * optional transaction.v1.Node v1 = 1000;
 * @return {?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Node}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.getV1 = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Node} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_interactive_transaction_v1_interactive_submission_data_pb.Node, 1000));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.transaction.v1.Node|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} returns this
*/
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.setV1 = function(value) {
  return jspb.Message.setOneofWrapperField(this, 1000, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.oneofGroups_[0], value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.clearV1 = function() {
  return this.setV1(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node.prototype.hasV1 = function() {
  return jspb.Message.getField(this, 1000) != null;
};


/**
 * optional string version = 1;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.getVersion = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 1, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.setVersion = function(value) {
  return jspb.Message.setProto3StringField(this, 1, value);
};


/**
 * repeated string roots = 2;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.getRootsList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 2));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.setRootsList = function(value) {
  return jspb.Message.setField(this, 2, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.addRoots = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 2, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.clearRootsList = function() {
  return this.setRootsList([]);
};


/**
 * repeated Node nodes = 3;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node>}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.getNodesList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node, 3));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
*/
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.setNodesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 3, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.addNodes = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 3, opt_value, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.Node, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.clearNodesList = function() {
  return this.setNodesList([]);
};


/**
 * repeated NodeSeed node_seeds = 4;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed>}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.getNodeSeedsList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed, 4));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
*/
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.setNodeSeedsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 4, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed}
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.addNodeSeeds = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 4, opt_value, proto.com.daml.ledger.api.v2.interactive.DamlTransaction.NodeSeed, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.DamlTransaction} returns this
 */
proto.com.daml.ledger.api.v2.interactive.DamlTransaction.prototype.clearNodeSeedsList = function() {
  return this.setNodeSeedsList([]);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
partiesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
packageName: jspb.Message.getFieldWithDefault(msg, 2, ""),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 3, ""),
vettingValidAt: (f = msg.getVettingValidAt()) && google_protobuf_timestamp_pb.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest;
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addParties(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setPackageName(value);
      break;
    case 3:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    case 4:
      var value = new google_protobuf_timestamp_pb.Timestamp;
      reader.readMessage(value,google_protobuf_timestamp_pb.Timestamp.deserializeBinaryFromReader);
      msg.setVettingValidAt(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPartiesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPackageName();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      3,
      f
    );
  }
  f = message.getVettingValidAt();
  if (f != null) {
    writer.writeMessage(
      4,
      f,
      google_protobuf_timestamp_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * repeated string parties = 1;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.getPartiesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.setPartiesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.addParties = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.clearPartiesList = function() {
  return this.setPartiesList([]);
};


/**
 * optional string package_name = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.getPackageName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.setPackageName = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional string synchronizer_id = 3;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 3, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 3, value);
};


/**
 * optional google.protobuf.Timestamp vetting_valid_at = 4;
 * @return {?proto.google.protobuf.Timestamp}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.getVettingValidAt = function() {
  return /** @type{?proto.google.protobuf.Timestamp} */ (
    jspb.Message.getWrapperField(this, google_protobuf_timestamp_pb.Timestamp, 4));
};


/**
 * @param {?proto.google.protobuf.Timestamp|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.setVettingValidAt = function(value) {
  return jspb.Message.setWrapperField(this, 4, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.clearVettingValidAt = function() {
  return this.setVettingValidAt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionRequest.prototype.hasVettingValidAt = function() {
  return jspb.Message.getField(this, 4) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
packagePreference: (f = msg.getPackagePreference()) && proto.com.daml.ledger.api.v2.interactive.PackagePreference.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse;
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PackagePreference;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PackagePreference.deserializeBinaryFromReader);
      msg.setPackagePreference(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPackagePreference();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PackagePreference.serializeBinaryToWriter
    );
  }
};


/**
 * optional PackagePreference package_preference = 1;
 * @return {?proto.com.daml.ledger.api.v2.interactive.PackagePreference}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.getPackagePreference = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.interactive.PackagePreference} */ (
    jspb.Message.getWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PackagePreference, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.interactive.PackagePreference|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse} returns this
*/
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.setPackagePreference = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.clearPackagePreference = function() {
  return this.setPackagePreference(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackageVersionResponse.prototype.hasPackagePreference = function() {
  return jspb.Message.getField(this, 1) != null;
};





if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PackagePreference.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.toObject = function(includeInstance, msg) {
  var f, obj = {
packageReference: (f = msg.getPackageReference()) && com_daml_ledger_api_v2_package_reference_pb.PackageReference.toObject(includeInstance, f),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackagePreference}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PackagePreference;
  return proto.com.daml.ledger.api.v2.interactive.PackagePreference.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackagePreference}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new com_daml_ledger_api_v2_package_reference_pb.PackageReference;
      reader.readMessage(value,com_daml_ledger_api_v2_package_reference_pb.PackageReference.deserializeBinaryFromReader);
      msg.setPackageReference(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PackagePreference.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPackageReference();
  if (f != null) {
    writer.writeMessage(
      1,
      f,
      com_daml_ledger_api_v2_package_reference_pb.PackageReference.serializeBinaryToWriter
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * optional com.daml.ledger.api.v2.PackageReference package_reference = 1;
 * @return {?proto.com.daml.ledger.api.v2.PackageReference}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.getPackageReference = function() {
  return /** @type{?proto.com.daml.ledger.api.v2.PackageReference} */ (
    jspb.Message.getWrapperField(this, com_daml_ledger_api_v2_package_reference_pb.PackageReference, 1));
};


/**
 * @param {?proto.com.daml.ledger.api.v2.PackageReference|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} returns this
*/
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.setPackageReference = function(value) {
  return jspb.Message.setWrapperField(this, 1, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.clearPackageReference = function() {
  return this.setPackageReference(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.hasPackageReference = function() {
  return jspb.Message.getField(this, 1) != null;
};


/**
 * optional string synchronizer_id = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackagePreference} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackagePreference.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.toObject = function(includeInstance, msg) {
  var f, obj = {
partiesList: (f = jspb.Message.getRepeatedField(msg, 1)) == null ? undefined : f,
packageName: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement;
  return proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.addParties(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setPackageName(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPartiesList();
  if (f.length > 0) {
    writer.writeRepeatedString(
      1,
      f
    );
  }
  f = message.getPackageName();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * repeated string parties = 1;
 * @return {!Array<string>}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.getPartiesList = function() {
  return /** @type {!Array<string>} */ (jspb.Message.getRepeatedField(this, 1));
};


/**
 * @param {!Array<string>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.setPartiesList = function(value) {
  return jspb.Message.setField(this, 1, value || []);
};


/**
 * @param {string} value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.addParties = function(value, opt_index) {
  return jspb.Message.addToRepeatedField(this, 1, value, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.clearPartiesList = function() {
  return this.setPartiesList([]);
};


/**
 * optional string package_name = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.getPackageName = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement} returns this
 */
proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.prototype.setPackageName = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.toObject = function(includeInstance, msg) {
  var f, obj = {
packageVettingRequirementsList: jspb.Message.toObjectList(msg.getPackageVettingRequirementsList(),
    proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.toObject, includeInstance),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 2, ""),
vettingValidAt: (f = msg.getVettingValidAt()) && google_protobuf_timestamp_pb.Timestamp.toObject(includeInstance, f)
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest;
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement;
      reader.readMessage(value,proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.deserializeBinaryFromReader);
      msg.addPackageVettingRequirements(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    case 3:
      var value = new google_protobuf_timestamp_pb.Timestamp;
      reader.readMessage(value,google_protobuf_timestamp_pb.Timestamp.deserializeBinaryFromReader);
      msg.setVettingValidAt(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPackageVettingRequirementsList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement.serializeBinaryToWriter
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
  f = message.getVettingValidAt();
  if (f != null) {
    writer.writeMessage(
      3,
      f,
      google_protobuf_timestamp_pb.Timestamp.serializeBinaryToWriter
    );
  }
};


/**
 * repeated PackageVettingRequirement package_vetting_requirements = 1;
 * @return {!Array<!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement>}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.getPackageVettingRequirementsList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement>} */ (
    jspb.Message.getRepeatedWrapperField(this, proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement, 1));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.setPackageVettingRequirementsList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.addPackageVettingRequirements = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.com.daml.ledger.api.v2.interactive.PackageVettingRequirement, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.clearPackageVettingRequirementsList = function() {
  return this.setPackageVettingRequirementsList([]);
};


/**
 * optional string synchronizer_id = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * optional google.protobuf.Timestamp vetting_valid_at = 3;
 * @return {?proto.google.protobuf.Timestamp}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.getVettingValidAt = function() {
  return /** @type{?proto.google.protobuf.Timestamp} */ (
    jspb.Message.getWrapperField(this, google_protobuf_timestamp_pb.Timestamp, 3));
};


/**
 * @param {?proto.google.protobuf.Timestamp|undefined} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} returns this
*/
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.setVettingValidAt = function(value) {
  return jspb.Message.setWrapperField(this, 3, value);
};


/**
 * Clears the message field making it undefined.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.clearVettingValidAt = function() {
  return this.setVettingValidAt(undefined);
};


/**
 * Returns whether this field is set.
 * @return {boolean}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesRequest.prototype.hasVettingValidAt = function() {
  return jspb.Message.getField(this, 3) != null;
};



/**
 * List of repeated fields within this message type.
 * @private {!Array<number>}
 * @const
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.repeatedFields_ = [1];



if (jspb.Message.GENERATE_TO_OBJECT) {
/**
 * Creates an object representation of this proto.
 * Field names that are reserved in JavaScript and will be renamed to pb_name.
 * Optional fields that are not set will be set to undefined.
 * To access a reserved field use, foo.pb_<name>, eg, foo.pb_default.
 * For the list of reserved names please see:
 *     net/proto2/compiler/js/internal/generator.cc#kKeyword.
 * @param {boolean=} opt_includeInstance Deprecated. whether to include the
 *     JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @return {!Object}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.toObject = function(opt_includeInstance) {
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.toObject(opt_includeInstance, this);
};


/**
 * Static version of the {@see toObject} method.
 * @param {boolean|undefined} includeInstance Deprecated. Whether to include
 *     the JSPB instance for transitional soy proto support:
 *     http://goto/soy-param-migration
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} msg The msg instance to transform.
 * @return {!Object}
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.toObject = function(includeInstance, msg) {
  var f, obj = {
packageReferencesList: jspb.Message.toObjectList(msg.getPackageReferencesList(),
    com_daml_ledger_api_v2_package_reference_pb.PackageReference.toObject, includeInstance),
synchronizerId: jspb.Message.getFieldWithDefault(msg, 2, "")
  };

  if (includeInstance) {
    obj.$jspbMessageInstance = msg;
  }
  return obj;
};
}


/**
 * Deserializes binary data (in protobuf wire format).
 * @param {jspb.ByteSource} bytes The bytes to deserialize.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.deserializeBinary = function(bytes) {
  var reader = new jspb.BinaryReader(bytes);
  var msg = new proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse;
  return proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.deserializeBinaryFromReader(msg, reader);
};


/**
 * Deserializes binary data (in protobuf wire format) from the
 * given reader into the given message object.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} msg The message object to deserialize into.
 * @param {!jspb.BinaryReader} reader The BinaryReader to use.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.deserializeBinaryFromReader = function(msg, reader) {
  while (reader.nextField()) {
    if (reader.isEndGroup()) {
      break;
    }
    var field = reader.getFieldNumber();
    switch (field) {
    case 1:
      var value = new com_daml_ledger_api_v2_package_reference_pb.PackageReference;
      reader.readMessage(value,com_daml_ledger_api_v2_package_reference_pb.PackageReference.deserializeBinaryFromReader);
      msg.addPackageReferences(value);
      break;
    case 2:
      var value = /** @type {string} */ (reader.readStringRequireUtf8());
      msg.setSynchronizerId(value);
      break;
    default:
      reader.skipField();
      break;
    }
  }
  return msg;
};


/**
 * Serializes the message to binary data (in protobuf wire format).
 * @return {!Uint8Array}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.serializeBinary = function() {
  var writer = new jspb.BinaryWriter();
  proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.serializeBinaryToWriter(this, writer);
  return writer.getResultBuffer();
};


/**
 * Serializes the given message to binary data (in protobuf wire
 * format), writing to the given BinaryWriter.
 * @param {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} message
 * @param {!jspb.BinaryWriter} writer
 * @suppress {unusedLocalVariables} f is only used for nested messages
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.serializeBinaryToWriter = function(message, writer) {
  var f = undefined;
  f = message.getPackageReferencesList();
  if (f.length > 0) {
    writer.writeRepeatedMessage(
      1,
      f,
      com_daml_ledger_api_v2_package_reference_pb.PackageReference.serializeBinaryToWriter
    );
  }
  f = message.getSynchronizerId();
  if (f.length > 0) {
    writer.writeString(
      2,
      f
    );
  }
};


/**
 * repeated com.daml.ledger.api.v2.PackageReference package_references = 1;
 * @return {!Array<!proto.com.daml.ledger.api.v2.PackageReference>}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.getPackageReferencesList = function() {
  return /** @type{!Array<!proto.com.daml.ledger.api.v2.PackageReference>} */ (
    jspb.Message.getRepeatedWrapperField(this, com_daml_ledger_api_v2_package_reference_pb.PackageReference, 1));
};


/**
 * @param {!Array<!proto.com.daml.ledger.api.v2.PackageReference>} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} returns this
*/
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.setPackageReferencesList = function(value) {
  return jspb.Message.setRepeatedWrapperField(this, 1, value);
};


/**
 * @param {!proto.com.daml.ledger.api.v2.PackageReference=} opt_value
 * @param {number=} opt_index
 * @return {!proto.com.daml.ledger.api.v2.PackageReference}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.addPackageReferences = function(opt_value, opt_index) {
  return jspb.Message.addToRepeatedWrapperField(this, 1, opt_value, proto.com.daml.ledger.api.v2.PackageReference, opt_index);
};


/**
 * Clears the list making it empty but non-null.
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.clearPackageReferencesList = function() {
  return this.setPackageReferencesList([]);
};


/**
 * optional string synchronizer_id = 2;
 * @return {string}
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.getSynchronizerId = function() {
  return /** @type {string} */ (jspb.Message.getFieldWithDefault(this, 2, ""));
};


/**
 * @param {string} value
 * @return {!proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse} returns this
 */
proto.com.daml.ledger.api.v2.interactive.GetPreferredPackagesResponse.prototype.setSynchronizerId = function(value) {
  return jspb.Message.setProto3StringField(this, 2, value);
};


/**
 * @enum {number}
 */
proto.com.daml.ledger.api.v2.interactive.HashingSchemeVersion = {
  HASHING_SCHEME_VERSION_UNSPECIFIED: 0,
  HASHING_SCHEME_VERSION_V2: 2
};

goog.object.extend(exports, proto.com.daml.ledger.api.v2.interactive);
