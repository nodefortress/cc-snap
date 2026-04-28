import styled, { css } from 'styled-components';

interface StatusBadgeProps {
  status: 'approved' | 'rejected' | 'pending' | 'info';
}

const statusStyles = {
  approved: css`
    background-color: ${(props) => props.theme.palette.success.light};
    color: ${(props) => props.theme.palette.success.dark};
  `,
  rejected: css`
    background-color: ${(props) => props.theme.palette.error.light};
    color: ${(props) => props.theme.palette.error.dark};
  `,
  pending: css`
    background-color: ${(props) => props.theme.palette.warning.light};
    color: ${(props) => props.theme.palette.warning.dark};
  `,
  info: css`
    background-color: ${(props) => props.theme.palette.info.light};
    color: ${(props) => props.theme.palette.info.dark};
  `,
};

export const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${(props) => props.theme.palette.grey.white};
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${(props) => props.theme.spacing.base};
  box-shadow: ${(props) => props.theme.shadow.dividerBottom.boxShadow};
`;

export const Title = styled.h3`
  margin: 0;
  color: ${(props) => props.theme.palette.grey.black};
  font-family: ${(props) => props.theme.typography.h4.fontFamily};
  font-size: ${(props) => props.theme.typography.h4.fontSize};
  font-weight: ${(props) => props.theme.typography.h4.fontWeight};
  line-height: ${(props) => props.theme.typography.h4.lineHeight};
`;

export const Counter = styled.span`
  color: ${(props) => props.theme.palette.grey.grey1};
  font-family: ${(props) => props.theme.typography.p2.fontFamily};
  font-size: ${(props) => props.theme.typography.p2.fontSize};
  line-height: ${(props) => props.theme.typography.p2.lineHeight};
`;

export const EmptyState = styled.div`
  padding: ${(props) => props.theme.spacing.xLarge}
    ${(props) => props.theme.spacing.base};
  text-align: center;
  color: ${(props) => props.theme.palette.grey.grey1};
  font-family: ${(props) => props.theme.typography.p1.fontFamily};
  font-size: ${(props) => props.theme.typography.p1.fontSize};
  line-height: ${(props) => props.theme.typography.p1.lineHeight};
`;

export const Entries = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Entry = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme.spacing.tiny2};
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.base};
  box-shadow: ${(props) => props.theme.shadow.dividerBottom.boxShadow};
`;

export const EntryTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${(props) => props.theme.spacing.small};
`;

export const EntryTitle = styled.div`
  color: ${(props) => props.theme.palette.grey.black};
  font-family: ${(props) => props.theme.typography.bold.fontFamily};
  font-size: ${(props) => props.theme.typography.p2.fontSize};
  font-weight: ${(props) => props.theme.typography.bold.fontWeight};
  line-height: ${(props) => props.theme.typography.p2.lineHeight};
  word-break: break-word;
`;

export const StatusBadge = styled.span<StatusBadgeProps>`
  border-radius: ${(props) => props.theme.corner.medium};
  padding: ${(props) => props.theme.spacing.tiny}
    ${(props) => props.theme.spacing.tiny2};
  font-family: ${(props) => props.theme.typography.bold.fontFamily};
  font-size: ${(props) => props.theme.typography.c1.fontSize};
  font-weight: ${(props) => props.theme.typography.bold.fontWeight};
  line-height: ${(props) => props.theme.typography.c1.lineHeight};
  text-transform: capitalize;
  white-space: nowrap;
  ${(props) => statusStyles[props.status]}
`;

export const EntryMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${(props) => props.theme.spacing.tiny2};
  color: ${(props) => props.theme.palette.grey.grey1};
  font-family: ${(props) => props.theme.typography.c1.fontFamily};
  font-size: ${(props) => props.theme.typography.c1.fontSize};
  line-height: ${(props) => props.theme.typography.c1.lineHeight};
`;

export const MetaPill = styled.span`
  background-color: ${(props) => props.theme.palette.grey.grey4};
  border-radius: ${(props) => props.theme.corner.small};
  padding: ${(props) => props.theme.spacing.tiny}
    ${(props) => props.theme.spacing.tiny2};
  word-break: break-word;
`;

export const EntryDetails = styled.p`
  margin: 0;
  color: ${(props) => props.theme.palette.grey.grey1};
  font-family: ${(props) => props.theme.typography.p2.fontFamily};
  font-size: ${(props) => props.theme.typography.p2.fontSize};
  line-height: ${(props) => props.theme.typography.p2.lineHeight};
  word-break: break-word;
`;
