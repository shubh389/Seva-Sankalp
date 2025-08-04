import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HealthRecord } from "@shared/types";
import {
  FileText,
  Calendar,
  User,
  Download,
  Share2,
  Edit3,
} from "lucide-react";

interface RecordDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: HealthRecord | null;
  onEdit?: (record: HealthRecord) => void;
  onShare?: (record: HealthRecord) => void;
}

export function RecordDetailsModal({
  isOpen,
  onClose,
  record,
  onEdit,
  onShare,
}: RecordDetailsModalProps) {
  if (!record) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "bg-green-100 text-green-800";
      case "Abnormal":
        return "bg-red-100 text-red-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Active":
        return "bg-blue-100 text-blue-800";
      case "Complete":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>{record.description}</span>
          </DialogTitle>
          <DialogDescription>
            Medical record details and related information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Information */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Record Type</h4>
              <Badge variant="secondary">{record.type}</Badge>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Status</h4>
              <Badge className={getStatusColor(record.status)}>
                {record.status}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Date</h4>
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(record.date)}</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Provider</h4>
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="h-4 w-4" />
                <span>{record.provider}</span>
              </div>
            </div>
          </div>

          {/* Details Section */}
          {record.details && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Details</h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                {record.details.diagnosis && (
                  <div>
                    <span className="font-medium text-gray-700">
                      Diagnosis:{" "}
                    </span>
                    <span className="text-gray-600">
                      {record.details.diagnosis}
                    </span>
                  </div>
                )}

                {record.details.medication && (
                  <div>
                    <span className="font-medium text-gray-700">
                      Medication:{" "}
                    </span>
                    <span className="text-gray-600">
                      {record.details.medication}
                    </span>
                  </div>
                )}

                {record.details.dosage && (
                  <div>
                    <span className="font-medium text-gray-700">Dosage: </span>
                    <span className="text-gray-600">
                      {record.details.dosage}
                    </span>
                  </div>
                )}

                {record.details.notes && (
                  <div>
                    <span className="font-medium text-gray-700">Notes: </span>
                    <span className="text-gray-600">
                      {record.details.notes}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Attachments */}
          {record.details?.attachments &&
            record.details.attachments.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">
                  Attachments
                </h4>
                <div className="space-y-2">
                  {record.details.attachments.map((attachment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">
                          {attachment}
                        </span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Confidence Level */}
          {record.confidenceLevel && (
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">
                AI Confidence Level
              </h4>
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${record.confidenceLevel}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-600">
                  {record.confidenceLevel}%
                </span>
              </div>
            </div>
          )}

          {/* Access Level */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Access Level</h4>
            <Badge variant="outline" className="capitalize">
              {record.accessLevel}
            </Badge>
          </div>
        </div>

        <DialogFooter className="flex justify-between">
          <div className="flex space-x-2">
            {onShare && (
              <Button variant="outline" onClick={() => onShare(record)}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            )}
            {onEdit && (
              <Button variant="outline" onClick={() => onEdit(record)}>
                <Edit3 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
          </div>
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
