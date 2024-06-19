import React, { useEffect, useState } from "react";
import { Col, Card, Table } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { getVerfiedViewByID } from "../../../services/adminApiService/verifiedlistApiService/VerifiedLIstApiService";
import { formatLable } from "../../../utils/colorAsperStatus";
import doc from "../../../images/google-docs.png";
import imgPdf from "../../../images/pdf.png";
import {
  getCityFromId,
  getCountryFromId,
  getStateFromId,
} from "../../../utils/CountryConveter";
const ViewUser = () => {
  const { id } = useParams();
  const [individualverifyData, setIndividualverifyData] = useState({});
  const [insituteVerifyList, setInsituteVerifyList] = useState([]);
  useEffect(() => {
    const fetchVerifiedDetailsList = async (typeId) => {
      try {
        const response = await getVerfiedViewByID(typeId, id);
        console.log("verifiedResponse", response);
        setIndividualverifyData(response?.data?.data);
      } catch (error) {
        console.error("Error fetching verification list:", error);
      }
    };

    fetchVerifiedDetailsList(1);
  }, [id]);

  const isValidUrl = (string) => {
    console.log("string", string);
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };
  const fetchCountryName = async () => {
    if (Object.keys(individualverifyData).length > 0) {
     
      const countryName = await getCountryFromId(
        individualverifyData?.indivisual?.country
      );
      const stateName = await getStateFromId(
        individualverifyData?.indivisual?.country,
        individualverifyData?.indivisual?.state
      );
      const cityName = await getCityFromId(
        individualverifyData?.indivisual?.state,
        individualverifyData?.indivisual?.city
      );
      
      const baseList = [
        { id: 1, label: "First Name", value: individualverifyData?.first_name },
        {
          id: 2,
          label: "Middle Name",
          value: individualverifyData?.middle_name,
        },
        { id: 3, label: "Last Name", value: individualverifyData?.last_name },
        {
          id: 4,
          label: "Father Name",
          value: individualverifyData?.indivisual?.father_name,
        },
        {
          id: 5,
          label: "Date of Birth",
          value: individualverifyData?.indivisual?.dob,
        },
        { id: 6, label: "Age", value: individualverifyData?.indivisual?.age },
        {
          id: 7,
          label: "Gender",
          value: individualverifyData?.indivisual?.gender,
          key: "gender",
        },
        {
          id: 8,
          label: "Mobile",
          value: individualverifyData?.indivisual?.mobile,
          key: "mobile",
        },
        {
          id: 9,
          label: "Email",
          value: individualverifyData?.email,
          key: "email",
        },
        {
          id: 10,
          label: "Address",
          value: individualverifyData?.indivisual?.address,
          key: "address",
        },
        {
          id: 11,
          label: "Landmark",
          value: individualverifyData?.indivisual?.landmark,
          key: "landmark",
        },
        { id: 12, label: "Country", value: countryName, key: "country" },
        { id: 13, label: "State", value: stateName, key: "state" },
        { id: 14, label: "District", value: individualverifyData?.indivisual?.city_name,key: "city" },
        {
          id: 15,
          label: "PinCode",
          value: individualverifyData?.indivisual?.pincode,
        },
        {
          id: 16,
          label: "Nationality",
          value: individualverifyData?.indivisual?.nationality,
        },
        {
          id: 17,
          label: "Sport Name",
          value: individualverifyData?.refsport?.sport_name,
        },
        {
          id: 18,
          label: "Kit Size",
          value: individualverifyData?.indivisual?.kit_size_name,
        },
        {
          id: 19,
          label: "Athlete Level",
          value: individualverifyData?.indivisual?.athlete_level,
        },
        { id: 20, label: "Unique ID", value: individualverifyData?.atom_id },
        {
          id: 21,
          label: "Account Holder Name",
          value: individualverifyData?.indivisual?.account_holder_name,
        },
        {
          id: 22,
          label: "Bank Account Number",
          value: individualverifyData?.indivisual?.bank_account_number,
        },
        {
          id: 23,
          label: "IFSC Code",
          value: individualverifyData?.indivisual?.ifsc_code,
        },
        {
          id: 24,
          label: "Branch Name",
          value: individualverifyData?.indivisual?.branch_name,
        },
        {
          id: 25,
          label: "Education Level",
          value: individualverifyData?.indivisual?.education_level,
        },
        {
          id: 26,
          label: "Marital Status",
          value: individualverifyData?.indivisual?.maritial_status,
        },
        {
          id: 27,
          label: "Highest Achievement",
          value: individualverifyData?.indivisual?.highest_achievement,
        },
        {
          id: 28,
          label: "Identity Card",
          value: individualverifyData?.indivisual?.identity_card,
        },
        {
          id: 29,
          label: "Organization Name",
          value: individualverifyData?.indivisual?.name_of_organization,
        },
        {
          id: 30,
          label: "Identity Type",
          value: individualverifyData?.indivisual?.identity_type,
        },
        {
          id: 31,
          label: "User Type",
          value: individualverifyData?.user_type,
        },
         {
          id: 30,
          label: "Mother Name",
          value: individualverifyData?.indivisual?.mother_name,
        },
      ];

      if (
        individualverifyData.indivisual_docs &&
        Array.isArray(individualverifyData.indivisual_docs)
      ) {
        individualverifyData.indivisual_docs.forEach((doc, index) => {
          const displayLabel =
            doc.doc_name === "other" ? "Last Year Marksheet" : doc.doc_name;
          baseList.push({
            id: 32 + index, // Assuming the IDs continue sequentially
            label: displayLabel,
            value: doc.doc_file, // Assuming you want to display the file or use doc_name
            // key: `registration_doc_${index + 1}`,
            // action: false,
            // remark: storedRemarks[23 + index] || ""
          });
        });
      }

      setInsituteVerifyList(baseList);
    }
  };
  useEffect(() => {
    fetchCountryName();
  }, [individualverifyData, id]);
  return (
    <>
      <div className="row">
        <Col lg={12} className="mb-3">
          <Card className="mb-3" style={{ height: "auto" }}>
            <Card.Header>
              <Card.Title className="text-danger">VERIFIED DETAILS</Card.Title>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>SN</th>
                    <th>Form Fields</th>
                    <th>Form Data</th>
                  </tr>
                </thead>
                <tbody>
                  {insituteVerifyList
                    .filter((data) => data.value)
                    .map((data, index) => (
                      <tr key={data.id}>
                        <td>{index + 1}</td>
                        <td>
                          <span style={{ color: "#886CC0" }}>
                            <strong>{formatLable(data?.label)}</strong>
                          </span>
                          <br />
                        </td>
                        <td>
                          {isValidUrl(data.value) ? (
                            <div>
                              {data.value.includes(".pdf") ? (
                                <img
                                  src={imgPdf}
                                  alt={data.label}
                                  style={{ maxWidth: "100px", height: "auto" }}
                                />
                              ) : data.value.includes(".doc") ? (
                                <img
                                  src={doc}
                                  alt={data.label}
                                  style={{ maxWidth: "100px", height: "auto" }}
                                />
                              ) : (
                                <img
                                  src={data.value}
                                  alt={data.label}
                                  style={{ maxWidth: "100px", height: "auto" }}
                                />
                              )}
                              <a
                                href={data.value}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text_view mx-1"
                              >
                                View file
                              </a>
                            </div>
                          ) : (
                            <span style={{ fontSize: "13px" }}>
                              {data.value}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </div>
    </>
  );
};

export default ViewUser;
