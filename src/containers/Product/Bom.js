/**************************************************************************/
/*  Bom.js                                                                */
/**************************************************************************/
/*                       Tệp này là một phần của:                         */
/*                             Open CDP                                   */
/*                        https://flast.vn                                */
/**************************************************************************/

import { useContext, useState } from 'react';
import RestEditModal from 'components/RestLayout/RestEditModal';
import FormListAddition from 'components/form/FormListAddtion';
import { Alert, Button, Card, Col, Form, Input, Row, Select, Spin, Typography, message } from 'antd';
import { DeleteOutlined, PlusOutlined, SwitcherOutlined } from '@ant-design/icons';
import FormSelectInfiniteMaterial from 'components/form/SelectInfinite/FormSelectInfiniteMaterial';
import FormInputNumber from 'components/form/FormInputNumber';
import FormHidden from 'components/form/FormHidden';
import { FormContextCustom } from 'components/context/FormContextCustom';
import CustomButton from 'components/CustomButton';
import FormInput from 'components/form/FormInput';
import { formatMoney } from 'utils/dataUtils';
import RequestUtils from 'utils/RequestUtils';
import { useEffectAsync } from 'hooks/MyHooks';
import FormSelect from 'components/form/FormSelect';

const ProductBomContainer = ({ closeModal, data }) => {
  const [record, setRecord] = useState({});
  const [loadingBoms, setLoadingBoms] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffectAsync(async () => {
    setLoadingBoms(true);
    setLoadError('');
    try {
      const response = await RequestUtils.Get(`/product-material/find-by-product/${data.id}`);
      if (response?.errorCode !== 200 || !Array.isArray(response?.data)) {
        setLoadError(response?.response?.data?.message || response?.message || 'Không tải được BOM của sản phẩm');
        setRecord({ product: data });
        return;
      }
      setRecord({
        boms: response.data.length
          ? response.data
          : [{ productId: data.id, version: 'v1', status: 1, productMaterials: [{}] }],
        product: data,
      });
    } catch (error) {
      setLoadError(error?.response?.data?.message || error?.message || 'Không tải được BOM của sản phẩm');
    } finally {
      setLoadingBoms(false);
    }
  }, [data]);

  const onSubmit = async ({ boms = [] }) => {
    if (!boms.length) {
      message.error('Sản phẩm cần có ít nhất một phiên bản BOM');
      return;
    }
    const payload = boms.map(bom => ({
      ...bom,
      productId: data.id,
      productMaterials: (bom.productMaterials || []).map(line => ({ ...line, productId: data.id })),
    }));
    const response = await RequestUtils.Post(
      `/product-material/save/${data.id}`,
      payload,
    );
    const errorCode = response?.errorCode ?? response?.response?.data?.errorCode;
    const responseMessage = response?.response?.data?.message ?? response?.message;
    if (errorCode === 200) {
      message.success(responseMessage || 'Lưu sản phẩm và BOM thành công');
      closeModal?.();
    } else {
      message.error(responseMessage || 'Không thể lưu BOM');
    }
  };

  return (
    <RestEditModal
      isMergeRecordOnSubmit={false}
      updateRecord={(values) => setRecord(cur => ({ ...cur, ...values }))}
      onSubmit={onSubmit}
      record={record}
      closeModal={closeModal}
    >
      <Typography.Title level={5}>
        <SwitcherOutlined />
        <span style={{ marginLeft: 12 }}>Cấu hình sản phẩm và BOM: {data.name}</span>
      </Typography.Title>
      {loadingBoms && <Spin tip="Đang tải BOM..." />}
      {!loadingBoms && loadError && <Alert type="error" showIcon message={loadError} />}
      {!loadingBoms && !loadError && <>
        <Form.List name="boms">
          {(fields, { add, remove }) => <>
            {fields.map(field => <div key={field.key} style={{ position: 'relative' }}>
              <BOMFields field={field} />
              {fields.length > 1 && (
                <Button
                  danger
                  type="text"
                  icon={<DeleteOutlined />}
                  onClick={() => remove(field.name)}
                  style={{ position: 'absolute', right: 8, top: 0 }}
                >Xóa phiên bản</Button>
              )}
            </div>)}
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={() => add({
                productId: data.id,
                version: `v${fields.length + 1}`,
                status: 1,
                productMaterials: [{}],
              })}
              style={{ marginBottom: 16 }}
            >Thêm phiên bản BOM</Button>
          </>}
        </Form.List>
        <div style={{ width: '100%' }}>
          <CustomButton htmlType="submit" />
        </div>
      </>}
    </RestEditModal>
  );
};

const BOMFields = ({ field }) => {
  const { name = 0 } = field || {};
  const { record } = useContext(FormContextCustom);
  return (
    <Card size="small" title={`BOM ${name + 1}`} style={{ marginBottom: 16 }}>
      <FormHidden name={[name, 'bomProductId']} />
      <FormHidden name={[name, 'productId']} />
      <Row gutter={16}>
        <Col md={8} xs={24}>
          <FormInput required name={[name, 'version']} label="Phiên bản" placeholder="Ví dụ: v1" />
        </Col>
        <Col md={8} xs={24}>
          <Form.Item name={[name, 'status']} label="Trạng thái">
            <Select options={[{ value: 1, label: 'Đang sử dụng' }, { value: 0, label: 'Ngừng sử dụng' }]} />
          </Form.Item>
        </Col>
        <Col md={8} xs={24}>
          <Form.Item name={[name, 'description']} label="Ghi chú">
            <Input placeholder="Mô tả phiên bản BOM" />
          </Form.Item>
        </Col>
      </Row>
      <FormListAddition
        name={[name, 'productMaterials']}
        textAddNew="Thêm nguyên vật liệu"
      >
        <BOMMaterialFields bomIndex={name} product={record?.product} />
      </FormListAddition>
    </Card>
  );
};

const BOMMaterialFields = ({ field, bomIndex, product }) => {
  const { name = 0 } = field || {};
  const { form } = useContext(FormContextCustom);
  const [material, setMaterial] = useState({});
  const fieldName = (key) => [name, key];
  const formPath = (key) => ['boms', bomIndex, 'productMaterials', name, key];
  const materialId = Form.useWatch(formPath('materialId'), form);
  const materialUnit = Form.useWatch(formPath('materialUnit'), form);

  useEffectAsync(async () => {
    if (!materialId) {
      setMaterial({});
      return;
    }
    const { data: selectedMaterial } = await RequestUtils.Get('/material/find-id', { id: materialId });
    setMaterial(selectedMaterial || {});
    if (selectedMaterial?.unitType) {
      form.setFieldValue(formPath('materialUnit'), selectedMaterial.unitType);
    }
  }, [materialId]);

  const onSelectMaterial = (_value, selected) => {
    setMaterial(selected || {});
    form.setFieldValue(formPath('materialUnit'), selected?.unitType);
    if (selected?.unitType !== 'DIMENSION') {
      form.setFieldValue(formPath('price'), selected?.pricePerUnit);
    }
  };

  const updateDimensionPrice = () => {
    const width = form.getFieldValue(formPath('width'));
    const height = form.getFieldValue(formPath('height'));
    if (width > 0 && height > 0 && material?.pricePerUnit > 0) {
      form.setFieldValue(formPath('price'), ((width / 100) * (height / 100) * material.pricePerUnit).toFixed(2));
    }
  };

  return (
    <Card size="small" style={{ margin: '0 0 12px 16px' }}>
      <FormHidden name={fieldName('productMaterialId')} />
      <FormHidden name={fieldName('bomProductId')} />
      <FormHidden name={fieldName('productId')} />
      <FormHidden name={fieldName('materialUnit')} />
      <Row gutter={16}>
        <Col md={12} xs={24}>
          <FormSelectInfiniteMaterial
            required
            name={fieldName('materialId')}
            placeholder="Chọn vật liệu"
            label="Vật liệu"
            onChangeGetSelectedItem={onSelectMaterial}
          />
        </Col>
        <Col md={12} xs={24}>
          <FormSelect
            required
            name={fieldName('skuId')}
            label="SKU"
            placeholder="Chọn SKU"
            resourceData={product?.skus || []}
          />
        </Col>
        <Col md={8} xs={24}>
          <FormInputNumber required step={0.01} name={fieldName('quantity')} label="Số lượng" placeholder="Số lượng" />
        </Col>
        {materialUnit === 'DIMENSION' && <>
          <Col md={8} xs={24}>
            <FormInputNumber required step={0.01} name={fieldName('width')} label="Chiều rộng (cm)" onChange={updateDimensionPrice} />
          </Col>
          <Col md={8} xs={24}>
            <FormInputNumber required step={0.01} name={fieldName('height')} label="Chiều dài (cm)" onChange={updateDimensionPrice} />
          </Col>
        </>}
        <Col md={12} xs={24}>
          <FormInputNumber required step={0.01} name={fieldName('price')} label="Đơn giá định mức" />
        </Col>
        <Col md={12} xs={24}>
          {material?.pricePerUnit > 0 && (
            <Typography.Text>Đơn giá vật liệu: {formatMoney(material.pricePerUnit)} / {material.unit}</Typography.Text>
          )}
        </Col>
      </Row>
    </Card>
  );
};

export default ProductBomContainer;
